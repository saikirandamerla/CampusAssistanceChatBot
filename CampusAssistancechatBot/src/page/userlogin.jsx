import React, { useState } from 'react'
import supabase from '../supabase/supabase.js'

const styles = `
.login-screen {
  position: fixed;
  inset: 0;
  width: 100vw;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: linear-gradient(135deg, #1e90ff 0%, #22c55e 45%, #0a0a0a 100%);
}

.login-card {
  width: 100%;
  max-width: 480px;
  background: rgba(10, 10, 10, 0.85);
  border: 1px solid rgba(30, 144, 255, 0.35);
  border-radius: 16px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.6), inset 0 0 0 1px rgba(34, 197, 94, 0.15);
  padding: 28px;
  backdrop-filter: blur(6px);
}

.login-title {
  margin: 0 0 18px 0;
  font-size: 28px;
  font-weight: 800;
  text-align: center;
  color: #e6f4ff;
  letter-spacing: 0.2px;
}

.login-form {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.label {
  color: #a3e3ff;
  font-weight: 600;
  font-size: 14px;
}

.input {
  width: 100%;
  padding: 8px 10px;
  border-radius: 6px;
  border: 1px solid rgba(30, 144, 255, 0.35);
  background: transparent;
  color: #eaf6ff;
  outline: none;
  font-size: 14px;
  transition: box-shadow 0.2s ease, border-color 0.2s ease;
}

.input::placeholder {
  color: #a6c3d8;
}

.input:focus {
  border-color: #22c55e;
  box-shadow: 0 0 0 2px rgba(34, 197, 94, 0.25);
}

.alert {
  border-radius: 10px;
  padding: 10px 12px;
  font-size: 14px;
}

.alert.error {
  background: rgba(220, 38, 38, 0.15);
  border: 1px solid rgba(220, 38, 38, 0.4);
  color: #fecaca;
}

.alert.success {
  background: rgba(34, 197, 94, 0.15);
  border: 1px solid rgba(34, 197, 94, 0.45);
  color: #bbf7d0;
}

.submit {
  margin-top: 8px;
  width: 100%;
  padding: 10px 14px;
  border-radius: 10px;
  border: 1px solid rgba(30, 144, 255, 0.35);
  background: linear-gradient(90deg, #1e90ff, #22c55e);
  color: #0b1220;
  font-weight: 800;
  letter-spacing: 0.3px;
  cursor: pointer;
  font-size: 14px;
}

.submit:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.meta-text {
  margin-top: 14px;
  text-align: center;
  color: #c9eaff;
}

.link {
  color: #22c55e;
  font-weight: 700;
  text-decoration: none;
}

.link:hover {
  text-decoration: underline;
}
`;

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [successMessage, setSuccessMessage] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    setErrorMessage('')
    setSuccessMessage('')

    if (!email || !password) {
      setErrorMessage('Please enter both email and password.')
      return
    }

    setIsSubmitting(true)
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      })
      if (error) {
        setErrorMessage(error.message)
        return
      }
      if (data?.session) {
        setSuccessMessage('Logged in successfully!')
        // TODO: navigate to dashboard if routing is added
      }
    } catch (err) {
      setErrorMessage(err?.message || 'Unexpected error occurred. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <>
      <style>{styles}</style>
      <div className="login-screen">
        <div className="login-card">
          <h1 className="login-title">Login</h1>
          <form className="login-form" onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="email" className="label">Email</label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="put your email here"
                className="input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label htmlFor="password" className="label">Password</label>
              <input
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="Password"
                className="input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {errorMessage && <div className="alert error" role="alert">{errorMessage}</div>}
            {successMessage && <div className="alert success" role="status">{successMessage}</div>}

            <button className="submit" type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Signing in…' : 'Login'}
            </button>
          </form>

          <p className="meta-text">
            Don't have an account?
            <a className="link" href="#"> Research</a>
          </p>
          <p className="meta-text">
            Forgot your password?
            <a className="link" href="#"> Reset password</a>
          </p>
        </div>
      </div>
    </>
  )
}
