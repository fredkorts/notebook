import * as jwt from 'jsonwebtoken'

const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret'
const JWT_COOKIE_NAME = process.env.JWT_COOKIE_NAME || 'auth'
const JWT_EXPIRES_DAYS = Number(process.env.JWT_EXPIRES_DAYS || 7)

export interface JWTPayload {
  userId: string
  email: string
  iat?: number
  exp?: number
}

export function signSession(payload: Omit<JWTPayload, 'iat' | 'exp'>) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: `${JWT_EXPIRES_DAYS}d` })
}

export function verifySession(token: string): JWTPayload {
  return jwt.verify(token, JWT_SECRET) as JWTPayload
}

export { JWT_COOKIE_NAME }
