import { render, screen, fireEvent } from '@testing-library/react'
import NoteCard from '../components/NoteCard'

const note = { id:'1', user_id:'u', title:'T', content:'C', created_at:'', updated_at:'' }

it('renders title and content', () => {
  render(<NoteCard note={note} onEdit={()=>{}} onDelete={()=>{}} />)
  expect(screen.getByText('T')).toBeInTheDocument()
  expect(screen.getByText('C')).toBeInTheDocument()
})

it('calls onEdit', () => {
  const fn = vi.fn()
  render(<NoteCard note={note} onEdit={fn} onDelete={()=>{}} />)
  fireEvent.click(screen.getByText('Edit'))
  expect(fn).toHaveBeenCalled()
})
