import { NextResponse } from 'next/server'
import { initDb, get, run } from '@/server/db'

export async function GET(request, { params }) {
  try {
    await initDb()
    const hospital = await get('SELECT * FROM hospitals WHERE id = ?', [parseInt(params.id)])
    if (!hospital) return NextResponse.json({ error: 'Hospital not found' }, { status: 404 })
    return NextResponse.json({ hospital })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

export async function PATCH(request, { params }) {
  try {
    await initDb()
    const body = await request.json()
    const { action, reason, name, email, phone, address, city, state, zipcode, country, license_number, beds_count } = body
    
    const hospitalId = parseInt(params.id)

    if (action === 'block') {
      await run('UPDATE hospitals SET status = ?, is_blocked = ?, blocked_reason = ?, blocked_at = ?, updated_at = ? WHERE id = ?', [
        'blocked', 1, reason || null, new Date().toISOString(), new Date().toISOString(), hospitalId
      ])
    } else if (action === 'unblock') {
      await run('UPDATE hospitals SET status = ?, is_blocked = ?, blocked_reason = ?, blocked_at = ?, updated_at = ? WHERE id = ?', [
        'active', 0, null, null, new Date().toISOString(), hospitalId
      ])
    } else {
      // Update hospital details
      const updates = []
      const params_arr = []
      if (name) { updates.push('name = ?'); params_arr.push(name) }
      if (email) { updates.push('email = ?'); params_arr.push(email) }
      if (phone) { updates.push('phone = ?'); params_arr.push(phone) }
      if (address) { updates.push('address = ?'); params_arr.push(address) }
      if (city) { updates.push('city = ?'); params_arr.push(city) }
      if (state) { updates.push('state = ?'); params_arr.push(state) }
      if (zipcode) { updates.push('zipcode = ?'); params_arr.push(zipcode) }
      if (country) { updates.push('country = ?'); params_arr.push(country) }
      if (license_number) { updates.push('license_number = ?'); params_arr.push(license_number) }
      if (beds_count !== undefined) { updates.push('beds_count = ?'); params_arr.push(beds_count) }
      
      if (updates.length > 0) {
        updates.push('updated_at = ?')
        params_arr.push(new Date().toISOString())
        params_arr.push(hospitalId)
        await run(`UPDATE hospitals SET ${updates.join(', ')} WHERE id = ?`, params_arr)
      }
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

export async function DELETE(request, { params }) {
  try {
    await initDb()
    // Soft delete for now
    await run('UPDATE hospitals SET deleted_at = ?, updated_at = ? WHERE id = ?', [
      new Date().toISOString(), new Date().toISOString(), parseInt(params.id)
    ])
    return NextResponse.json({ success: true })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
