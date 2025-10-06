import { Form, Input, Button, Typography, message } from 'antd'
import { AxiosError } from 'axios'
import api from '../services/api'

interface RegisterFormData {
  email: string
  password: string
}

interface ApiErrorResponse {
  error: string
}

export default function Register() {
  const [form] = Form.useForm()
  
  const onFinish = async (values: RegisterFormData) => {
    try {
      await api.post('/auth/register', values)
      message.success('Registration successful. Check your email to verify.')
    } catch (error) {
      const axiosError = error as AxiosError<ApiErrorResponse>
      const errorMessage = axiosError?.response?.data?.error ?? 'Registration failed'
      message.error(errorMessage)
    }
  }
  return (
    <>
      <Typography.Title level={3}>Register</Typography.Title>
      <Form form={form} layout="vertical" onFinish={onFinish}>
        <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email' }]}>
          <Input />
        </Form.Item>
        <Form.Item name="password" label="Password" rules={[{ required: true, min: 8 }]}>
          <Input.Password />
        </Form.Item>
        <Button type="primary" htmlType="submit">Register</Button>
      </Form>
    </>
  )
}
