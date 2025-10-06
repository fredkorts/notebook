import { useState, useMemo } from 'react'
import { Grid, Row, Col, Typography, Empty, message } from 'antd'
import { useSwipeable } from 'react-swipeable'
import { useNotes } from '../hooks/useNotes'
import NoteCard from '../components/NoteCard'
import NoteEditor from '../components/NoteEditor'
import AddNoteButton from '../components/AddNoteButton'
import { type Note } from '../services/notes'

const useBreakpoint = Grid.useBreakpoint

export default function Notes() {
  const { data: notes = [], isLoading, error, createMut, updateMut, deleteMut } = useNotes()
  const screens = useBreakpoint()
  const isMobile = !screens.md && window.innerWidth < 600

  const [activeIdx, setActiveIdx] = useState(0)
  const [editorOpen, setEditorOpen] = useState(false)
  const [editing, setEditing] = useState<Note | null>(null)

  const handlers = useSwipeable({
    onSwipedLeft: () => setActiveIdx(i => Math.min(i + 1, (notes?.length ?? 1) - 1)),
    onSwipedRight: () => setActiveIdx(i => Math.max(i - 1, 0)),
    trackMouse: true
  })

  const active = useMemo(() => notes[activeIdx], [notes, activeIdx])

  const openCreate = () => { setEditing(null); setEditorOpen(true) }
  const openEdit = (note: Note) => { setEditing(note); setEditorOpen(true) }
  const onSubmit = async (payload: {title:string; content:string}) => {
    try {
      if (editing) await updateMut.mutateAsync({ id: editing.id, data: payload })
      else await createMut.mutateAsync(payload)
      setEditorOpen(false)
      setEditing(null)
      message.success('Saved')
    } catch (e: unknown) {
      const errorMessage = e instanceof Error ? e.message : 
        (e as { response?: { data?: { error?: string } } })?.response?.data?.error ?? 'Save failed'
      message.error(errorMessage)
    }
  }
  const onDelete = async (id: string) => {
    try { 
      await deleteMut.mutateAsync(id)
      message.success('Deleted') 
    } catch (e: unknown) { 
      const errorMessage = e instanceof Error ? e.message :
        (e as { response?: { data?: { error?: string } } })?.response?.data?.error ?? 'Delete failed'
      message.error(errorMessage)
    }
  }

  if (isLoading) return <Typography.Paragraph>Loading…</Typography.Paragraph>
  if (error) return <Typography.Paragraph>Error loading notes</Typography.Paragraph>

  if (isMobile) {
    return (
      <div {...handlers} style={{ padding: 16 }}>
        {notes.length === 0 ? <Empty description="No notes yet" /> :
          <NoteCard note={active} onEdit={openEdit} onDelete={onDelete} active />}
        <AddNoteButton onClick={openCreate} />
        <NoteEditor open={editorOpen} onCancel={() => setEditorOpen(false)} onSubmit={onSubmit} initial={editing ?? undefined} />
      </div>
    )
  }

  // Desktop >=600px: grid
  return (
    <div style={{ padding: 16 }}>
      {notes.length === 0 ? <Empty description="No notes yet" /> :
        <Row gutter={[16,16]}>
          {notes.map((n, i) => (
            <Col key={n.id} xs={24} sm={12} md={8} lg={6} onClick={() => setActiveIdx(i)}>
              <NoteCard note={n} onEdit={openEdit} onDelete={onDelete} active={i===activeIdx} />
            </Col>
          ))}
        </Row>}
      <AddNoteButton onClick={openCreate} />
      <NoteEditor open={editorOpen} onCancel={() => setEditorOpen(false)} onSubmit={onSubmit} initial={editing ?? undefined} />
    </div>
  )
}
