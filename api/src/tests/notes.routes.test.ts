import request from 'supertest'
import express from 'express'
import cookieParser from 'cookie-parser'
import { notesRouter } from '../routes/notes.routes'

const app = express()
app.use(express.json())
app.use(cookieParser())
app.use('/notes', notesRouter)

it('requires auth', async () => {
  const res = await request(app).get('/notes')
  expect(res.status).toBe(401)
})
