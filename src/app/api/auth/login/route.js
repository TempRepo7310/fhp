import { NextResponse } from 'next/server'
import { initDb, get } from '@/server/db'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'dev_jwt_secret'

export async function POST(request) {
  try {
    await initDb()
    const body = await request.json()
    const { email, password } = body
    if (!email || !password) return NextResponse.json({ error: 'Missing credentials' }, { status: 400 })

    const user = await get('SELECT * FROM users WHERE email = ?', [email])
    if (!user) return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })

    // Support dev plaintext marker: '__PLAINTEXT__{password}'
    let ok = false
    if (user.password_hash && user.password_hash.startsWith('__PLAINTEXT__')) {
      const expected = user.password_hash.replace('__PLAINTEXT__', '')
      ok = password === expected
    } else {
      // bcryptjs stored hash from MySQL dump uses $2y$ prefix — bcryptjs can verify
      ok = await bcrypt.compare(password, user.password_hash)
    }
    if (!ok) return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })

    const token = jwt.sign({ userId: user.id, roleId: user.role_id }, JWT_SECRET, { expiresIn: '4h' })

    return NextResponse.json({ token, user: { id: user.id, email: user.email, first_name: user.first_name, last_name: user.last_name, role_id: user.role_id } })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
