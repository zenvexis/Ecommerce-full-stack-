import { useState } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../auth/AuthContext'
import { useToast } from '../../context/ToastContext'

export default function LoginPage() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const { addToast } = useToast()

  const [form, setForm] = useState({ username: '', password: '' })
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    try {
      await login(form) // creates OTP challenge
      addToast('OTP sent to your email', 'success')
      navigate('/verify-otp', { state: { from: location.state?.from } })
    } catch (err) {
      // Extract error message - could be from response.data (string) or err.message
      let errorMsg = 'Login failed'
      if (err.response?.data) {
        errorMsg = typeof err.response.data === 'string' 
          ? err.response.data 
          : err.response.data.message || JSON.stringify(err.response.data)
      } else if (err.message) {
        errorMsg = err.message
      }
      addToast(errorMsg, 'error')
      console.error('Login error:', err)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="auth-page">
      <h1>Welcome Back</h1>
      <p>Sign in to access your account</p>

      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <input
            className="input"
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
            required
            autoFocus
          />
        </div>

        <div className="form-group">
          <input
            className="input"
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary" disabled={isLoading}>
          {isLoading ? 'Sending OTP...' : 'Sign In'}
        </button>

        <div style={{ marginTop: '1rem', textAlign: 'center', fontSize: '0.9rem' }}>
          <Link to="/forgot-password" style={{ color: 'var(--primary)' }}>
            Forgot password?
          </Link>
          <div style={{ marginTop: '0.5rem', color: 'var(--text-muted)' }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color: 'var(--primary)', fontWeight: 500 }}>
              Register
            </Link>
          </div>
        </div>
      </form>
    </div>
  )
}





