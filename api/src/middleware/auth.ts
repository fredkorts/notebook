import type { Request, Response, NextFunction } from 'express'
import { verifySession, JWT_COOKIE_NAME } from '../utils/jwt'

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const token = req.cookies?.[JWT_COOKIE_NAME]
  if (!token) return res.status(401).json({ error: 'unauthorized' })
  try {
    const session = verifySession(token)
    ;(req as any).userId = session.userId
    next()
  } catch {
    return res.status(401).json({ error: 'unauthorized' })
  }
}
