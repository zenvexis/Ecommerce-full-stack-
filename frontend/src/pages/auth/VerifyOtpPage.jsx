import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../../auth/AuthContext'

export default function VerifyOtpPage() {
  const { otpChallenge, verifyRegistration, verifyLogin } = useAuth()
  const [code, setCode] = useState('')
  const [error, setError] = useState(null)
  const navigate = useNavigate()
  const location = useLocation()

  if (!otpChallenge) {
    return <p>No active OTP challenge. Please register or login again.</p>
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    try {
      if (otpChallenge.type === 'register') {
        await verifyRegistration({ otpId: otpChallenge.otpId, code })
        navigate('/login')
      } else if (otpChallenge.type === 'login') {
        await verifyLogin({ otpId: otpChallenge.otpId, code })
        const from = location.state?.from?.pathname || '/'
        navigate(from)
      } else if (otpChallenge.type === 'reset') {
        // This path is handled in ResetPasswordPage, but keep here as a fallback.
        navigate('/reset-password')
      }
    } catch (err) {
      setError(err.response?.data || 'OTP verification failed')
    }
  }

  return (
    <div className="auth-page">
      <h1>Enter verification code</h1>
      <p style={{ fontSize: '0.9rem', opacity: 0.9 }}>
        We sent a 6‑digit code to your email. Please enter it below to continue.
      </p>
      <form className="auth-form" onSubmit={handleSubmit}>
        {error && <p className="auth-error">{error}</p>}
        <input
          className="input"
          placeholder="6‑digit code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          maxLength={6}
          required
        />
        <button type="submit" className="btn btn-primary">
          Verify
        </button>
      </form>
    </div>
  )
}





