import { Layout, Menu } from 'antd'
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Register from './pages/Register.tsx'
import Login from './pages/Login.tsx'
import Verify from './pages/Verify.tsx'
import Notes from './pages/Notes.tsx'

export default function App() {
  return (
    <BrowserRouter>
      <Layout style={{ minHeight: '100dvh' }}>
        <Layout.Header>
          <Menu theme="dark" mode="horizontal" selectable={false}
            items={[
              { key: 'notes', label: <Link to="/">Notes</Link> },
              { key: 'register', label: <Link to="/register">Register</Link> },
              { key: 'login', label: <Link to="/login">Login</Link> },
            ]}
          />
        </Layout.Header>
        <Layout.Content style={{ padding: 24 }}>
          <Routes>
            <Route path="/" element={<Notes />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/verify" element={<Verify />} />
          </Routes>
        </Layout.Content>
      </Layout>
    </BrowserRouter>
  )
}
