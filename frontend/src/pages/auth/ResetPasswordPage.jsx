import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../auth/AuthContext'

export default function ResetPasswordPage() {
  const { otpChallenge, resetPassword } = useAuth()
  const [code, setCode] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(null)
  const [message, setMessage] = useState(null)
  const navigate = useNavigate()

  if (!otpChallenge || otpChallenge.type !== 'reset') {
    return <p>No active reset request. Go to “Forgot password” first.</p>
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError(null)
    try {
      await resetPassword({ otpId: otpChallenge.otpId, code, newPassword: password })
      setMessage('Password changed successfully. You can now log in.')
      navigate('/login')
    } catch (err) {
      setError(err.response?.data || 'Reset failed')
    }
  }

  return (
    <div className="auth-page">
      <h1>Set new password</h1>
      <form className="auth-form" onSubmit={handleSubmit}>
        {error && <p className="auth-error">{error}</p>}
        {message && <p className="auth-success">{message}</p>}
        <input
          className="input"
          placeholder="Reset code"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          required
        />
        <input
          className="input"
          type="password"
          placeholder="New password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit" className="btn btn-primary">
          Update password
        </button>
      </form>
    </div>
  )
}





