import { Modal, Form, Input } from 'antd'
import { useEffect } from 'react'
import { type Note } from '../services/notes'

type Props = {
  open: boolean
  onCancel: () => void
  onSubmit: (data: { title: string; content: string }) => void
  initial?: Partial<Note>
}
export default function NoteEditor({ open, onCancel, onSubmit, initial }: Props) {
  const [form] = Form.useForm()
  useEffect(() => {
    form.setFieldsValue({ title: initial?.title ?? '', content: initial?.content ?? '' })
  }, [open])
  return (
    <Modal open={open} title={initial?.id ? 'Edit note' : 'New note'} onCancel={onCancel}
      onOk={() => form.submit()} destroyOnClose>
      <Form form={form} layout="vertical" onFinish={onSubmit}>
        <Form.Item label="Title" name="title" rules={[{ required: true }]}>
          <Input maxLength={200} />
        </Form.Item>
        <Form.Item label="Content" name="content" rules={[{ required: true }]}>
          <Input.TextArea rows={6} />
        </Form.Item>
      </Form>
    </Modal>
  )
}
