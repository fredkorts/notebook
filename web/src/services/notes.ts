import api from './api'

export type Note = {
  id: string
  user_id: string
  title: string
  content: string
  created_at: string
  updated_at: string
}

export async function fetchNotes(): Promise<Note[]> {
  const { data } = await api.get('/notes')
  return data.notes
}
export async function createNote(payload: {title:string; content:string}): Promise<Note> {
  const { data } = await api.post('/notes', payload)
  return data.note
}
export async function updateNote(id:string, payload: Partial<Pick<Note,'title'|'content'>>): Promise<Note> {
  const { data } = await api.put(`/notes/${id}`, payload)
  return data.note
}
export async function deleteNoteApi(id:string): Promise<void> {
  await api.delete(`/notes/${id}`)
}
