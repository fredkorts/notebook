import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { fetchNotes, createNote, updateNote, deleteNoteApi, type Note } from '../services/notes'

export function useNotes() {
  const qc = useQueryClient()
  const query = useQuery({ queryKey: ['notes'], queryFn: fetchNotes })

  const createMut = useMutation({
    mutationFn: (p: {title:string; content:string}) => createNote(p),
    onSuccess: (note) => {
      qc.setQueryData<Note[]>(['notes'], (old = []) => [note, ...old])
    }
  })

  const updateMut = useMutation({
    mutationFn: ({id, data}:{id:string; data: Partial<Pick<Note,'title'|'content'>>}) => updateNote(id, data),
    onSuccess: (note) => {
      qc.setQueryData<Note[]>(['notes'], (old = []) => old.map(n => n.id===note.id?note:n))
    }
  })

  const deleteMut = useMutation({
    mutationFn: (id:string) => deleteNoteApi(id),
    onSuccess: (_ , id) => {
      qc.setQueryData<Note[]>(['notes'], (old = []) => old.filter(n => n.id!==id))
    }
  })

  return { ...query, createMut, updateMut, deleteMut }
}
