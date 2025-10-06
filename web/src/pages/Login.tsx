import { Form, Input, Button, Typography, message } from 'antd'
import { AxiosError } from 'axios'
import api from '../services/api'

interface LoginFormData {
  email: string
  password: string
}

interface ApiErrorResponse {
  error: string
}

export default function Login() {
  const [form] = Form.useForm()
  
  const onFinish = async (values: LoginFormData) => {
    try {
      await api.post('/auth/login', values)
      message.success('Logged in!')
      window.location.href = '/'
    } catch (error) {
      const axiosError = error as AxiosError<ApiErrorResponse>
      const errorMessage = axiosError?.response?.data?.error ?? 'Login failed'
      message.error(errorMessage)
    }
  }
  return (
    <>
      <Typography.Title level={3}>Login</Typography.Title>
      <Form form={form} layout="vertical" onFinish={onFinish}>
        <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email' }]}>
          <Input />
        </Form.Item>
        <Form.Item name="password" label="Password" rules={[{ required: true }]}>
          <Input.Password />
        </Form.Item>
        <Button type="primary" htmlType="submit">Login</Button>
      </Form>
    </>
  )
}
