import { createContext, useContext, useEffect, useState } from 'react'
import axios from 'axios'

const AuthContext = createContext(null)

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8080'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [token, setToken] = useState(null)
  const [otpChallenge, setOtpChallenge] = useState(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('auth')
    if (saved) {
      const parsed = JSON.parse(saved)
      setUser(parsed.user)
      setToken(parsed.token)
    }
  }, [])

  useEffect(() => {
    if (token && user) {
      localStorage.setItem('auth', JSON.stringify({ token, user }))
    } else {
      localStorage.removeItem('auth')
    }
  }, [token, user])

  const authAxios = axios.create({
    baseURL: API_BASE,
  })

  authAxios.interceptors.request.use((config) => {
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  })

  async function register(data) {
    setLoading(true)
    try {
      const res = await axios.post(`${API_BASE}/api/auth/register`, data)
      setOtpChallenge({ ...res.data, type: 'register', email: data.email })
      return res.data
    } finally {
      setLoading(false)
    }
  }

  async function verifyRegistration({ otpId, code }) {
    setLoading(true)
    try {
      await axios.post(`${API_BASE}/api/auth/register/verify`, { otpId, code })
      setOtpChallenge(null)
    } finally {
      setLoading(false)
    }
  }

  async function login({ username, password }) {
    setLoading(true)
    try {
      const res = await axios.post(`${API_BASE}/api/auth/login`, { username, password })
      setOtpChallenge({ ...res.data, type: 'login', username })
      return res.data
    } catch (error) {
      // Extract error message from response
      const errorMessage = error.response?.data || error.message || 'Login failed. Please check your credentials.'
      throw new Error(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  async function verifyLogin({ otpId, code }) {
    setLoading(true)
    try {
      const res = await axios.post(`${API_BASE}/api/auth/login/verify`, { otpId, code })
      const roles = Array.isArray(res.data.roles) ? res.data.roles : []
      const currentUser = {
        id: res.data.id,
        username: res.data.username,
        email: res.data.email,
        roles,
      }
      setUser(currentUser)
      setToken(res.data.token)
      setOtpChallenge(null)
      return res.data
    } finally {
      setLoading(false)
    }
  }

  async function forgotPassword(email) {
    setLoading(true)
    try {
      const res = await axios.post(`${API_BASE}/api/auth/password/forgot`, { email })
      setOtpChallenge({ ...res.data, type: 'reset', email })
      return res.data
    } finally {
      setLoading(false)
    }
  }

  async function resetPassword({ otpId, code, newPassword }) {
    setLoading(true)
    try {
      await axios.post(`${API_BASE}/api/auth/password/reset`, { otpId, code, newPassword })
      setOtpChallenge(null)
    } finally {
      setLoading(false)
    }
  }

  function logout() {
    setUser(null)
    setToken(null)
    setOtpChallenge(null)
  }

  const value = {
    user,
    token,
    otpChallenge,
    loading,
    authAxios,
    register,
    verifyRegistration,
    login,
    verifyLogin,
    forgotPassword,
    resetPassword,
    logout,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}





