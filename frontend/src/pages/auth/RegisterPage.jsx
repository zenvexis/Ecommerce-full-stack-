import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../../auth/AuthContext'
import { useToast } from '../../context/ToastContext'
import LocationDropdown from '../../components/common/LocationDropdown'

export default function RegisterPage() {
  const { register } = useAuth()
  const navigate = useNavigate()
  const { addToast } = useToast()

  const [form, setForm] = useState({
    username: '',
    email: '',
    password: '',
    firstName: '',
    lastName: '',
    phoneNumber: '',
    villageId: null,
  })
  const [isLoading, setIsLoading] = useState(false)

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)
    try {
      await register(form)
      addToast('Registration successful! Please verify your email.', 'success')
      navigate('/verify-otp')
    } catch (err) {
      const msg = err.response?.data || 'Registration failed'
      addToast(msg, 'error')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="auth-page" style={{ maxWidth: '500px' }}>
      <h1>Create Account</h1>
      <p>Join us to start shopping</p>

      <form className="auth-form" onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <input
            className="input"
            name="firstName"
            placeholder="First Name"
            value={form.firstName}
            onChange={handleChange}
            required
          />
          <input
            className="input"
            name="lastName"
            placeholder="Last Name"
            value={form.lastName}
            onChange={handleChange}
            required
          />
        </div>

        <input
          className="input"
          name="username"
          placeholder="Username"
          value={form.username}
          onChange={handleChange}
          required
        />

        <input
          className="input"
          name="email"
          type="email"
          placeholder="Email Address"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          className="input"
          name="phoneNumber"
          placeholder="Phone Number"
          value={form.phoneNumber}
          onChange={handleChange}
        />

        <div>
          <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem', fontWeight: 500 }}>
            Location *
          </label>
          <LocationDropdown
            value={form.villageId ? { villageId: form.villageId } : null}
            onChange={(location) => {
              setForm((f) => ({ ...f, villageId: location?.villageId || null }))
            }}
          />
        </div>

        <input
          className="input"
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />

        <button type="submit" className="btn btn-primary" disabled={isLoading || !form.villageId}>
          {isLoading ? 'Creating Account...' : 'Register'}
        </button>

        <div style={{ marginTop: '1rem', textAlign: 'center', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
          Already have an account?{' '}
          <Link to="/login" style={{ color: 'var(--primary)', fontWeight: 500 }}>
            Sign In
          </Link>
        </div>
      </form>
    </div>
  )
}





