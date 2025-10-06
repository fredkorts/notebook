import request from 'supertest'
import express from 'express'

const app = express()
app.get('/health', (_req, res) => res.json({ status: 'ok' }))

it('returns ok from /health', async () => {
  const res = await request(app).get('/health')
  expect(res.status).toBe(200)
  expect(res.body).toEqual({ status: 'ok' })
})
