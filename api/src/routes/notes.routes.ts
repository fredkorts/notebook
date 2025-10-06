import { Router } from 'express'
import { requireAuth } from '../middleware/auth'
import { listNotes, getNote, createNote, updateNote, deleteNote } from '../controllers/notes.controller'

export const notesRouter = Router()

notesRouter.use(requireAuth)
notesRouter.get('/', listNotes)
notesRouter.post('/', createNote)
notesRouter.get('/:id', getNote)
notesRouter.put('/:id', updateNote)
notesRouter.delete('/:id', deleteNote)
