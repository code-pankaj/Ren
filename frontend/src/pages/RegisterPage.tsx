import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { authApi } from '../lib/api'
import { useAuthStore } from '../state/authStore'

export function RegisterPage() {
  const [displayName, setDisplayName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const setUser = useAuthStore((s) => s.setUser)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const data = await authApi.register({ displayName, email, password })
      setUser(data)
      navigate('/')
    } catch (err) {
      setError('Registration failed. Email may already be in use.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-dvh flex items-center justify-center p-4" style={{ backgroundColor: '#fdf6e3' }}>
      <div className="sketch-card p-8 w-full max-w-md animate-fade-in">
        {/* Logo */}
        <div className="text-center mb-8">
          <h1 className="font-hand text-5xl font-bold mb-2" style={{ color: '#3c3836' }}>
            Ren ✏️
          </h1>
          <p className="font-hand text-lg" style={{ color: '#928374' }}>
            Visual Workflow Builder
          </p>
        </div>

        <h2 className="font-hand text-2xl font-semibold mb-6 text-center" style={{ color: '#3c3836' }}>
          Create your account
        </h2>

        {error && (
          <div className="mb-4 px-4 py-2 rounded-lg font-ui text-sm animate-shake"
            style={{ border: '2px solid #fb4934', backgroundColor: '#f4c2be30', color: '#fb4934' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-hand text-sm font-semibold mb-1" style={{ color: '#665c54' }}>
              Name
            </label>
            <input
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              placeholder="Your name"
              required
              className="w-full px-4 py-3 font-ui text-sm rounded-lg focus:outline-none transition-colors"
              style={{ border: '2px solid #928374', backgroundColor: '#fdf6e3', color: '#3c3836' }}
            />
          </div>

          <div>
            <label className="block font-hand text-sm font-semibold mb-1" style={{ color: '#665c54' }}>
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              className="w-full px-4 py-3 font-ui text-sm rounded-lg focus:outline-none transition-colors"
              style={{ border: '2px solid #928374', backgroundColor: '#fdf6e3', color: '#3c3836' }}
            />
          </div>

          <div>
            <label className="block font-hand text-sm font-semibold mb-1" style={{ color: '#665c54' }}>
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Min 6 characters"
              required
              minLength={6}
              className="w-full px-4 py-3 font-ui text-sm rounded-lg focus:outline-none transition-colors"
              style={{ border: '2px solid #928374', backgroundColor: '#fdf6e3', color: '#3c3836' }}
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full font-hand text-lg font-semibold py-3 rounded-lg transition-all hover:translate-y-[-2px]"
            style={{
              border: '2px solid #83a598',
              backgroundColor: '#b8d4c8',
              color: '#3c3836',
              boxShadow: '3px 4px 0px rgba(60, 56, 54, 0.1)',
              opacity: loading ? 0.7 : 1,
            }}
          >
            {loading ? 'Creating account...' : 'Sign Up →'}
          </button>
        </form>

        <p className="text-center mt-6 font-ui text-sm" style={{ color: '#928374' }}>
          Already have an account?{' '}
          <Link to="/login" className="font-semibold underline" style={{ color: '#83a598' }}>
            Sign in
          </Link>
        </p>
      </div>
    </div>
  )
}
