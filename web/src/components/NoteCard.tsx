import { Card, Typography, Space, Button, Popconfirm } from 'antd'
import { type Note } from '../services/notes'

type Props = {
  note: Note
  onEdit: (note: Note) => void
  onDelete: (id: string) => void
  active?: boolean
}
export default function NoteCard({ note, onEdit, onDelete, active }: Props) {
  return (
    <Card
      style={{ border: active ? '2px solid #1677ff' : undefined }}
      title={note.title}
      extra={
        <Space size="small">
          <Button size="small" onClick={() => onEdit(note)}>Edit</Button>
          <Popconfirm title="Delete note?" onConfirm={() => onDelete(note.id)}>
            <Button size="small" danger>Delete</Button>
          </Popconfirm>
        </Space>
      }
    >
      <Typography.Paragraph style={{ whiteSpace: 'pre-wrap', margin: 0 }}>
        {note.content}
      </Typography.Paragraph>
    </Card>
  )
}
