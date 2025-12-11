import { NextResponse } from 'next/server'
import { loginHospital } from '../../../../server/auth'

export async function POST(request) {
  try {
    const { email, password } = await request.json()
    const result = await loginHospital(email, password, [2]) 
    return NextResponse.json({
      ...result,
      redirectTo: '/general/hospitals/dashboard' 
    })
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 401 })
  }
}
