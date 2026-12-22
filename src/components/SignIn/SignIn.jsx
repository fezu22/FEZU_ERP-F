import { useRef, useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

export default function SignIn({ onSignIn, loading = false, registrationAvailable = false }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const submissionRef = useRef(false)

  const submit = async (event) => {
    event.preventDefault()
    if (submissionRef.current || loading) return
    submissionRef.current = true
    setSubmitting(true)
    setError('')
    try {
      await onSignIn({ email, password, ...(registrationAvailable ? { name, registration: true } : {}) })
    } catch (issue) {
      setError(issue.message || 'Could not sign in.')
    } finally {
      submissionRef.current = false
      setSubmitting(false)
    }
  }

  return (
    <main className="min-h-screen grid place-items-center px-4 py-10 bg-[#fafaf9]">
      <section className="w-full max-w-md p-6 sm:p-8 bg-white border border-[#e7e5e4] rounded-2xl shadow-panel">
        <p className="text-[#1c1917] text-lg font-bold mb-0.5">Fazal Clothes</p>
        <p className="text-[#78716c] text-[10px] font-bold tracking-[3px] uppercase mb-2">Fezu ERP</p>
        <h1 className="text-[#1c1917] text-2xl sm:text-3xl font-bold">{registrationAvailable ? <>Create admin account <span className="text-lg font-semibold text-[#78716c]" dir="rtl">{'\u0627\u06cc\u0688\u0645\u0646 \u0627\u06a9\u0627\u0624\u0646\u0679'}</span></> : <>Sign in <span className="text-lg font-semibold text-[#78716c]" dir="rtl">{'\u0644\u0627\u06af \u0627\u0646'}</span></>}</h1>
        <form className="mt-6 space-y-4" onSubmit={submit}>
          {registrationAvailable && <label className="block text-sm font-semibold text-[#1c1917]">
            Admin name <span dir="rtl" className="text-xs font-medium text-[#78716c]">{'\u0646\u0627\u0645'}</span>
            <input
              autoComplete="name"
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="mt-1.5 w-full h-11 px-3.5 rounded-lg border border-[#e7e5e4] bg-white text-sm focus:outline-none focus:border-[#ea580c]"
              required
            />
          </label>}
          <label className="block text-sm font-semibold text-[#1c1917]">
            Email <span dir="rtl" className="text-xs font-medium text-[#78716c]">{'\u0627\u06cc\u0645\u06cc\u0644'}</span>
            <input
              autoComplete="username"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="mt-1.5 w-full h-11 px-3.5 rounded-lg border border-[#e7e5e4] bg-white text-sm focus:outline-none focus:border-[#ea580c]"
              required
            />
          </label>
          <label className="block text-sm font-semibold text-[#1c1917]">
            Password <span dir="rtl" className="text-xs font-medium text-[#78716c]">{'\u067e\u0627\u0633 \u0648\u0631\u0688'}</span>
            <div className="relative mt-1.5">
              <input
                autoComplete="current-password"
                type={showPassword ? 'text' : 'password'}
                minLength={registrationAvailable ? 12 : undefined}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                className="w-full h-11 px-3.5 pr-11 rounded-lg border border-[#e7e5e4] bg-white text-sm focus:outline-none focus:border-[#ea580c]"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                className="absolute right-1 top-1 w-9 h-9 grid place-items-center rounded-md text-[#78716c] hover:bg-[#fff7ed]"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                title={showPassword ? 'Hide password' : 'Show password'}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </label>
          {error && <p className="p-3 rounded-lg bg-red-50 text-red-700 text-sm" role="alert">{error}</p>}
          <button
            type="submit"
            disabled={loading || submitting}
            className="w-full h-11 rounded-lg bg-[#ea580c] hover:bg-[#c2410c] disabled:opacity-60 text-white text-sm font-bold"
          >
            {loading || submitting ? <>Please wait… <span dir="rtl">{'\u0628\u0631\u0627\u06c1 \u06a9\u0631\u0645 \u0627\u0646\u062a\u0638\u0627\u0631 \u06a9\u0631\u06cc\u06ba'}</span></> : registrationAvailable ? <>Create admin account <span dir="rtl">{'\u0627\u06cc\u0688\u0645\u0646 \u0628\u0646\u0627\u0626\u06cc\u06ba'}</span></> : <>Sign in <span dir="rtl">{'\u0644\u0627\u06af \u0627\u0646'}</span></>}
          </button>
        </form>

      </section>
    </main>
  )
}
