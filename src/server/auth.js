import { get } from './db'
import jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'dev_jwt_secret'

export async function loginHospital(email, password) {
  const hospital = await get('SELECT * FROM hospitals WHERE email = ?', [email])
  
  if (!hospital) throw new Error('Invalid credentials')


  if (hospital.password_hash !== `__PLAINTEXT__${password}`) {
    throw new Error('Invalid credentials')
  }

  if (hospital.status !== 'active') throw new Error('Hospital not active')
  if (hospital.is_blocked) throw new Error('Hospital is blocked')

  const token = jwt.sign(
    { hospitalId: hospital.id, role: 'hospital' },
    JWT_SECRET,
    { expiresIn: '4h' }
  )

  return {
    token,
    hospital: {
      id: hospital.id,
      name: hospital.name,
      email: hospital.email,
      generated_password: hospital.generated_password // optional, for showing once after creation
    }
  }
}


export async function loginPatient(email, password) {
  const patient = await get('SELECT * FROM patients WHERE email = ?', [email])

  if (!patient) throw new Error('Invalid credentials')

  if (patient.password_hash !== `__PLAINTEXT__${password}`) {
    throw new Error('Invalid credentials')
  }

  if (patient.status !== 'active') throw new Error('Patient not active')
  if (patient.is_blocked) throw new Error('Patient is blocked')

  const token = jwt.sign(
    { userId: patient.id, role: 'patient' },
    JWT_SECRET,
    { expiresIn: '4h' }
  )

  return {
    token,
    patient: {
      id: patient.id,
      first_name: patient.first_name,
      last_name: patient.last_name,
      email: patient.email,
      phone: patient.phone
    }
  }
}