import { NextResponse } from 'next/server'
import { initDb, run, all } from '@/server/db'

export async function GET(request) {
  try {
    await initDb()
    const logs = await all('SELECT * FROM audit_logs ORDER BY created_at DESC LIMIT 500')
    return NextResponse.json({ logs })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    await initDb()
    const body = await request.json()
    const { user_id, action, entity_type, entity_id, old_values, new_values, ip_address, user_agent } = body
    
    await run('INSERT INTO audit_logs VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)', [
      user_id, action, entity_type, entity_id,
      old_values ? JSON.stringify(old_values) : null,
      new_values ? JSON.stringify(new_values) : null,
      ip_address, user_agent
    ])

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
