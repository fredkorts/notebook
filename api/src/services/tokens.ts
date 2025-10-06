import { prisma } from '../utils/prisma'
import * as crypto from 'crypto'

const TOKEN_EXP_MINUTES = Number(process.env.TOKEN_EXP_MINUTES || 30)

export async function createVerificationToken(userId: string) {
  const token = crypto.randomBytes(32).toString('hex')
  const expires = new Date(Date.now() + TOKEN_EXP_MINUTES * 60_000)
  await prisma.verificationToken.create({
    data: { user_id: userId, token, expires_at: expires }
  })
  return token
}

export async function consumeVerificationToken(token: string) {
  const vt = await prisma.verificationToken.findUnique({ where: { token } })
  if (!vt) return null
  if (vt.expires_at < new Date()) {
    await prisma.verificationToken.delete({ where: { token } })
    return null
  }
  await prisma.verificationToken.delete({ where: { token } })
  return vt
}
