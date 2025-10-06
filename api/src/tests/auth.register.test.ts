import { prisma } from '../utils/prisma'

interface TableResult {
  table_name: string
}

it('user table exists', async () => {
  const tables = await prisma.$queryRawUnsafe(`
    SELECT table_name FROM information_schema.tables
    WHERE table_schema='public'
  `) as TableResult[]
  
  expect(tables.map((t: TableResult) => t.table_name)).toEqual(
    expect.arrayContaining(['User', 'VerificationToken', 'Note'])
  )
})
