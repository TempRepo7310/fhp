import { NextResponse } from 'next/server'
import { initDb, get } from '@/server/db'
import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'dev_jwt_secret'

export async function GET(request) {
  try {
    await initDb()
    const auth = request.headers.get('authorization')
    if (!auth || !auth.startsWith('Bearer ')) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    const token = auth.split(' ')[1]
    let payload
    try {
      payload = jwt.verify(token, JWT_SECRET)
    } catch (e) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 401 })
    }

    const user = await get('SELECT id, email, first_name, last_name, role_id FROM users WHERE id = ?', [payload.userId])
    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 })

    return NextResponse.json({ user, tokenPayload: payload })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
