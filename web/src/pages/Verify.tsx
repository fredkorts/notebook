import { useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Typography, message, Button } from 'antd'
import { AxiosError } from 'axios'
import api from '../services/api'

interface ApiErrorResponse {
  error: string
}

export default function Verify() {
  const [params] = useSearchParams()
  const token = params.get('token')

  useEffect(() => {
    const run = async () => {
      if (!token) return
      try {
        await api.post('/auth/verify', { token })
        message.success('Account verified. You can now log in.')
      } catch (error) {
        const axiosError = error as AxiosError<ApiErrorResponse>
        const errorMessage = axiosError?.response?.data?.error ?? 'Verification failed'
        message.error(errorMessage)
      }
    }
    run()
  }, [token])

  return (
    <>
      <Typography.Title level={3}>Email Verification</Typography.Title>
      <Typography.Paragraph>
        {token ? 'Verifying your account…' : 'Missing token.'}
      </Typography.Paragraph>
      <Button href="/login">Go to Login</Button>
    </>
  )
}
