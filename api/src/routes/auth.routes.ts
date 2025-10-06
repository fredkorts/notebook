import { Router } from 'express'
import { register, verify, login, logout } from '../controllers/auth.controller'
export const authRouter = Router()

authRouter.post('/register', register)
authRouter.post('/verify', verify)
authRouter.post('/login', login)
authRouter.post('/logout', logout)
