import type { Request, Response } from 'express'
import { prisma } from '../utils/prisma'
import { createNoteSchema, updateNoteSchema } from '../schemas/notes'

export async function listNotes(req: Request, res: Response) {
  const userId = (req as any).userId as string
  const notes = await prisma.note.findMany({
    where: { user_id: userId },
    orderBy: { created_at: 'desc' }
  })
  res.json({ notes })
}

export async function getNote(req: Request, res: Response) {
  const userId = (req as any).userId as string
  const id = req.params.id
  const note = await prisma.note.findFirst({ where: { id, user_id: userId } })
  if (!note) return res.status(404).json({ error: 'not_found' })
  res.json({ note })
}

export async function createNote(req: Request, res: Response) {
  const userId = (req as any).userId as string
  const parsed = createNoteSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: 'invalid_input' })
  const note = await prisma.note.create({
    data: { user_id: userId, title: parsed.data.title, content: parsed.data.content }
  })
  res.status(201).json({ note })
}

export async function updateNote(req: Request, res: Response) {
  const userId = (req as any).userId as string
  const id = req.params.id
  const parsed = updateNoteSchema.safeParse(req.body)
  if (!parsed.success) return res.status(400).json({ error: 'invalid_input' })
  const existing = await prisma.note.findFirst({ where: { id, user_id: userId } })
  if (!existing) return res.status(404).json({ error: 'not_found' })
  const note = await prisma.note.update({
    where: { id },
    data: { ...parsed.data }
  })
  res.json({ note })
}

export async function deleteNote(req: Request, res: Response) {
  const userId = (req as any).userId as string
  const id = req.params.id
  const existing = await prisma.note.findFirst({ where: { id, user_id: userId } })
  if (!existing) return res.status(404).json({ error: 'not_found' })
  await prisma.note.delete({ where: { id } })
  res.status(204).end()
}
