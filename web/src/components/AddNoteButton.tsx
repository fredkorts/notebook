import { FloatButton } from 'antd'
export default function AddNoteButton({ onClick }: { onClick: () => void }) {
  return <FloatButton onClick={onClick} type="primary" tooltip="Add note" />
}
