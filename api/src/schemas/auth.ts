import { z } from 'zod'

export const registerSchema = z.object({
  email: z.string()
    .email('Please enter a valid email address')
    .transform(v => v.toLowerCase().trim()),
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .max(100, 'Password cannot exceed 100 characters')
    .regex(/^(?=.*[A-Za-z])(?=.*\d)/, 'Password must contain at least one letter and one number')
})

export const loginSchema = z.object({
  email: z.string().email().transform(v => v.toLowerCase().trim()),
  password: z.string()
})

export const verifySchema = z.object({
  token: z.string().min(20)
})
