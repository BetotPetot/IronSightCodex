
import { useState } from 'react'
import { Link } from 'react-router-dom'

function Login({ onLogin }) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)

    async function handleSubmit(event) {
        event.preventDefault()

        setLoading(true)

        const success = await onLogin({ email, password })

        setLoading(false)

        if (!success) return
    }

    return (
        <section className="login-section">
            <div className="login-card">
                <h2>LOGIN</h2>
                <p>// ACCESS IRON SIGHT CODEX</p>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            id="password"
                            type="password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            required
                        />
                    </div>

                    <button type="submit" disabled={loading}>
                        {loading ? 'LOGGING IN...' : 'LOGIN'}
                    </button>
                </form>

                <p>
                    Don't have an account? <Link to="/register">REGISTER</Link>
                </p>

            </div>
        </section>
    )
}

export default Login
