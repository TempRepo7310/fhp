// /app/api/patients/route.js
import { NextResponse } from 'next/server'
import { initDb, run, all, get } from '@/server/db'

// Initialize DB if not already
export async function GET() {
  try {
    await initDb()
    const patients = await all('SELECT * FROM patients')
    return NextResponse.json({ patients })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Failed to fetch patients' }, { status: 500 })
  }
}

export async function POST(request) {
  try {
    await initDb()
    const body = await request.json()
    const {
      first_name,
      last_name,
      email,
      phone,
      age,
      gender,
      address,
      city,
      state,
      zipcode,
      country,
      hospital_id
    } = body

    // Basic validation
    if (!first_name || !last_name || !hospital_id) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    // Auto-generate password (optional)
    const generatedPassword = `${first_name.toLowerCase()}@${Math.floor(Math.random() * 1000)}`

    // Insert patient

    console.log('one')
    const result = await run(
      `INSERT INTO patients 
      (first_name, last_name, email, phone, age, gender, address, city, state, zipcode, country, hospital_id, password_hash, created_at, updated_at) 
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        first_name,
        last_name,
        email,
        phone || null,
        age || null,
        gender || null,
        address || null,
        city || null,
        state || null,
        zipcode || null,
        country || null,
        hospital_id,
        `__PLAINTEXT__${generatedPassword}`,
        new Date().toISOString(),
        new Date().toISOString()
      ]
    )

    console.log('two')

    return NextResponse.json({
      success: true,
      patientId: result.lastID,
      password: generatedPassword
    })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Failed to create patient' }, { status: 500 })
  }
}

export async function PATCH(request, { params }) {
  try {
    await initDb()
    const { id } = params
    const body = await request.json()

    const updates = []
    const params_arr = []

    // Only allow these fields to update
    const allowedFields = ['first_name','last_name','email','phone','age','gender','address','city','state','zipcode','country','hospital_id','status','is_blocked']

    for (const field of allowedFields) {
      if (field in body) {
        updates.push(`${field} = ?`)
        params_arr.push(body[field])
      }
    }

    if (updates.length > 0) {
      updates.push('updated_at = ?')
      params_arr.push(new Date().toISOString())
      params_arr.push(parseInt(id))
      await run(`UPDATE patients SET ${updates.join(', ')} WHERE id = ?`, params_arr)
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Failed to update patient' }, { status: 500 })
  }
}

export async function DELETE(request, { params }) {
  try {
    await initDb()
    const { id } = params
    await run('DELETE FROM patients WHERE id = ?', [parseInt(id)])
    return NextResponse.json({ success: true })
  } catch (err) {
    console.error(err)
    return NextResponse.json({ error: 'Failed to delete patient' }, { status: 500 })
  }
}
