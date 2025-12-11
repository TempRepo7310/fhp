import { NextResponse } from 'next/server'
import { initDb, run, all } from '@/server/db'

export async function GET(request) {
  try {
    await initDb()
    const hospitals = await all('SELECT * FROM hospitals')
    return NextResponse.json({ hospitals })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    await initDb()
    const body = await request.json()
    const { name, email, phone, address, city, state, zipcode, country, license_number, beds_count } = body
    
    if (!name || !email) {
      return NextResponse.json({ error: 'Name and email are required' }, { status: 400 })
    }

    const res = await run('INSERT INTO hospitals VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', [
      name, email, phone, address, city, state, zipcode, country, license_number, beds_count
    ])

    return NextResponse.json({ success: true, hospitalId: res.lastID })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
