
import { useState } from 'react'
import { Link } from 'react-router-dom'

function Register({ onRegister }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()

    setLoading(true)

    const success = await onRegister({
      name,
      email,
      password,
    })

    setLoading(false)

    if (!success) return
  }

  return (
    <section className="login-section">
      <div className="login-card">
        <h2>REGISTER</h2>
        <p>// CREATE IRON SIGHT CODEX ACCOUNT</p>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">Name</label>
            <input
              id="name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="register-email">Email</label>
            <input
              id="register-email"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="register-password">Password</label>
            <input
              id="register-password"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
              minLength={8}
            />
          </div>

          <button type="submit" disabled={loading}>
            {loading ? 'REGISTERING...' : 'REGISTER'}
          </button>
        </form>

        <p>
          Already have an account? <Link to="/login">LOGIN</Link>
        </p>
      </div>
    </section>
  )
}

export default Register
