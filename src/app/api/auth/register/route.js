import { NextResponse } from 'next/server'
import { initDb, run, get } from '@/server/db'
import bcrypt from 'bcryptjs'

export async function POST(request) {
  try {
    await initDb()
    const body = await request.json()
    const { email, password, first_name, last_name } = body
    if (!email || !password) return NextResponse.json({ error: 'Missing fields' }, { status: 400 })

    const existing = await get('SELECT id FROM users WHERE email = ?', [email])
    if (existing) return NextResponse.json({ error: 'Email already in use' }, { status: 409 })

    const hash = await bcrypt.hash(password, 10)
    const role_id = 3 // default to Doctor role; adjust as needed

    const res = await run('INSERT INTO users (email, password_hash, first_name, last_name, role_id, created_at, updated_at) VALUES (?, ?, ?, ?, ?, datetime("now"), datetime("now"))', [email, hash, first_name || null, last_name || null, role_id])

    return NextResponse.json({ success: true, userId: res.lastID })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
