import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { loginUser } from '../services/authService'

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (!email.trim() || !password) {
      setError('Please enter both email and password.')
      return
    }

    setLoading(true)

    try {
      const response = await loginUser({ email, password })

      if (response.success) {
        navigate('/dashboard')
      } else {
        setError(response.error || 'Login failed. Please try again.')
      }
    } catch (submitError) {
      setError(submitError.message || 'Unable to complete login. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center px-4 py-10">
      <div className="absolute inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top,_rgba(129,140,248,0.22),_transparent_42%)] pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-72 bg-[radial-gradient(circle_at_bottom,_rgba(34,211,238,0.18),_transparent_38%)] pointer-events-none" />

      <div className="relative z-10 w-full max-w-6xl overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/90 shadow-2xl shadow-slate-950/40 backdrop-blur-xl">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="relative overflow-hidden px-8 py-12 sm:px-12 sm:py-16 lg:px-16 lg:py-20">
            <div className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-br from-indigo-500/10 to-transparent" />
            <div className="relative z-10 space-y-8">
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-700/80 bg-white/5 px-4 py-2 text-sm text-slate-200">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-md shadow-emerald-500/40" />
                Secure access enabled
              </div>
              <div className="space-y-4">
                <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                  Sign in to your workspace
                </h1>
                <p className="max-w-xl text-slate-400 sm:text-lg">
                  Enter your email and password to continue. Your session is protected by JWT authentication and modern security controls.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5 shadow-xl shadow-slate-950/20">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Fast login</p>
                  <p className="mt-3 text-lg font-medium text-white">Quick account access with secure tokens</p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-slate-950/80 p-5 shadow-xl shadow-slate-950/20">
                  <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Responsive</p>
                  <p className="mt-3 text-lg font-medium text-white">Looks great on mobile, tablet, and desktop</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-950 px-8 py-10 sm:px-10 sm:py-12 lg:px-12 lg:py-16">
            <div className="mb-8">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">Welcome back</p>
              <h2 className="mt-3 text-3xl font-semibold text-white">Login to continue</h2>
              <p className="mt-2 text-sm text-slate-400 sm:text-base">
                Use your registered email and password to unlock the dashboard.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-3">
                <label htmlFor="email" className="block text-sm font-medium text-slate-300">
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="hello@example.com"
                  className="w-full rounded-3xl border border-slate-700/80 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
                />
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between gap-4">
                  <label htmlFor="password" className="text-sm font-medium text-slate-300">
                    Password
                  </label>
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="text-sm font-medium text-cyan-400 hover:text-cyan-300 focus:outline-none"
                  >
                    {showPassword ? 'Hide' : 'Show'}
                  </button>
                </div>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-3xl border border-slate-700/80 bg-slate-950/80 px-4 py-3 text-sm text-white outline-none transition focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500/20"
                />
              </div>

              {error && (
                <div className="rounded-3xl border border-rose-500/20 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="inline-flex w-full items-center justify-center rounded-3xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:bg-cyan-500/60"
              >
                {loading ? 'Signing in...' : 'Sign in'}
              </button>

              <div className="border-t border-slate-700/80 pt-5 text-center text-sm text-slate-500">
                Need help? Contact support or try again later.
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
