
import React, { useEffect, useState } from 'react'
import firebase from '../firebase.jsx'

export default function AuthPage({ onLogin }) {
  const [mode, setMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [status, setStatus] = useState('')
  const [loading, setLoading] = useState(false)
  const [confirmationResult, setConfirmationResult] = useState(null)

  useEffect(() => {
    if (!firebase || typeof window === 'undefined') return

    if (!window.recaptchaVerifier) {
      window.recaptchaVerifier = new firebase.auth.RecaptchaVerifier(
        'recaptcha-container',
        {
          size: 'invisible',
          callback: () => {
            console.log('reCAPTCHA verified')
          },
        }
      )
      window.recaptchaVerifier.render()
    }
  }, [])

  const handleLoginSubmit = (e) => {
    e.preventDefault()
    const effectiveEmail = email.trim()
    const displayName = name.trim() || effectiveEmail.split('@')[0]
    onLogin({ email: effectiveEmail, name: displayName })
  }

  const handleRegisterSubmit = (e) => {
    e.preventDefault()
    const effectiveEmail = email.trim()
    const displayName = name.trim() || effectiveEmail.split('@')[0]
    onLogin({ email: effectiveEmail, name: displayName })
  }

  
  const sendOtp = async () => {
    if (!phone.trim()) {
      setStatus('Please enter your phone number.')
      return
    }

    try {
      setLoading(true)
      setStatus('Sending OTP...')

      const appVerifier = window.recaptchaVerifier
      const result = await firebase
        .auth()
        .signInWithPhoneNumber(phone.trim(), appVerifier)

      setConfirmationResult(result)
      setStatus('OTP sent successfully!')
    } catch (err) {
      console.error(err)
      setStatus(err.message || 'Failed to send OTP')
    } finally {
      setLoading(false)
    }
  }

  
  const verifyOtp = async () => {
    if (!confirmationResult) {
      setStatus('Please request OTP first.')
      return
    }

    try {
      setLoading(true)
      setStatus('Verifying OTP...')

      const result = await confirmationResult.confirm(otp.trim())
      const userPhone = result.user.phoneNumber

      onLogin({ email: userPhone, name: userPhone })
      setStatus('Login successful!')
    } catch (err) {
      console.error(err)
      setStatus('Invalid OTP')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="page auth-page">
      <h2>Login</h2>

      <div className="auth-layout">
        <form
          className="card"
          onSubmit={mode === 'login' ? handleLoginSubmit : handleRegisterSubmit}
        >
          <h3>{mode === 'login' ? 'Email / Password Login' : 'Register'}</h3>

          {mode === 'register' && (
            <label>
              Name
              <input value={name} onChange={(e) => setName(e.target.value)} />
            </label>
          )}

          <label>
            Email
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </label>

          <label>
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>

          <div className="row">
            <button type="submit" className="btn">
              {mode === 'login' ? 'Login' : 'Register'}
            </button>
            <button
              type="button"
              className="btn alt"
              onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
            >
              {mode === 'login' ? 'Need an account? Register' : 'Back to Login'}
            </button>
          </div>
        </form>

        <div className="card">
          <h3>Or login with Phone OTP</h3>

          <label>
            Phone number
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91XXXXXXXXXX"
            />
          </label>

          <button className="btn" onClick={sendOtp} disabled={loading}>
            {loading ? 'Sending...' : 'Send OTP'}
          </button>

          {confirmationResult && (
            <>
              <label>
                Enter OTP
                <input value={otp} onChange={(e) => setOtp(e.target.value)} />
              </label>
              <button className="btn" onClick={verifyOtp} disabled={loading}>
                Verify & Login
              </button>
            </>
          )}

          {status && <p className="status-text">{status}</p>}
          <div id="recaptcha-container" />
        </div>
      </div>
    </section>
  )
}
