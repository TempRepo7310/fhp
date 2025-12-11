import { NextResponse } from 'next/server'
import { loginPatient } from '../../../../server/auth'

export async function POST(request) {
  try {
    const { email, password } = await request.json()
    const result = await loginPatient(email, password, [2]) 
    return NextResponse.json({
      ...result,
      redirectTo: '/general/patients/dashboard' 
    })
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 401 })
  }
}
