import type { Request, Response } from 'express'
import { prisma } from '../utils/prisma'
import { registerSchema, loginSchema, verifySchema } from '../schemas/auth'
import { hashPassword, verifyPassword } from '../utils/password'
import { createVerificationToken, consumeVerificationToken } from '../services/tokens'
import { sendVerificationEmail } from '../services/mailer'
import { signSession, JWT_COOKIE_NAME } from '../utils/jwt'

const APP_BASE_URL = process.env.APP_BASE_URL || 'http://localhost:5173'

export async function register(req: Request, res: Response) {
  const parsed = registerSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: 'invalid_input' })
  const { email, password } = parsed.data

  const existing = await prisma.user.findUnique({ where: { email } })
  if (existing) return res.status(409).json({ error: 'email_exists' })

  const password_hash = await hashPassword(password)
  const user = await prisma.user.create({
    data: { email, password_hash, is_verified: false }
  })

  const token = await createVerificationToken(user.id)
  const verifyUrl = `${APP_BASE_URL}/verify?token=${encodeURIComponent(token)}`
  await sendVerificationEmail(email, verifyUrl)

  return res.status(201).json({ ok: true })
}

export async function verify(req: Request, res: Response) {
  const parsed = verifySchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: 'invalid_input' })

  const vt = await consumeVerificationToken(parsed.data.token)
  if (!vt) return res.status(400).json({ error: 'invalid_or_expired' })

  await prisma.user.update({ where: { id: vt.user_id }, data: { is_verified: true } })
  return res.json({ ok: true })
}

export async function login(req: Request, res: Response) {
  const parsed = loginSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: 'invalid_input' })
  const { email, password } = parsed.data

  const user = await prisma.user.findUnique({ where: { email } })
  if (!user) return res.status(401).json({ error: 'invalid_credentials' })
  if (!user.is_verified) return res.status(403).json({ error: 'not_verified' })

  const ok = await verifyPassword(password, user.password_hash)
  if (!ok) return res.status(401).json({ error: 'invalid_credentials' })

  const token = signSession({ userId: user.id, email: user.email })
  res.cookie(JWT_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: false, // set true behind HTTPS in prod
    maxAge: 1000 * 60 * 60 * 24 * (Number(process.env.JWT_EXPIRES_DAYS || 7))
  })
  return res.json({ ok: true })
}

export async function logout(_req: Request, res: Response) {
  res.clearCookie(JWT_COOKIE_NAME)
  return res.json({ ok: true })
}
