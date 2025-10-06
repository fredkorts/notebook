import * as bcrypt from 'bcrypt'

const ROUNDS = 12

export async function hashPassword(password: string): Promise<string> {
  try {
    return await bcrypt.hash(password, ROUNDS)
  } catch (error) {
    throw new Error('Failed to hash password')
  }
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  try {
    return await bcrypt.compare(password, hash)
  } catch (error) {
    return false // Invalid hash format or other error
  }
}
