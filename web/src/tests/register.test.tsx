import { render, screen } from '@testing-library/react'
import Register from '../pages/Register'

it('renders register form', () => {
  render(<Register />)
  expect(screen.getByRole('heading', { name: /Register/i })).toBeInTheDocument()
  expect(screen.getByLabelText(/Email/i)).toBeInTheDocument()
  expect(screen.getByLabelText(/Password/i)).toBeInTheDocument()
  expect(screen.getByRole('button', { name: /Register/i })).toBeInTheDocument()
})
