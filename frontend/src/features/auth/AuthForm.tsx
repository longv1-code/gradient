import { useState } from 'react'
import type { SubmitEventHandler } from 'react'
import { useAuth } from '../../hooks/useAuth'

export function AuthForm() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [mode, setMode] = useState<'signup' | 'signin'>('signup')
    const { signUp, signIn, loading, error } = useAuth()

    const handleSubmit: SubmitEventHandler<HTMLFormElement> = async (e) => {
        e.preventDefault()
        const result = mode === 'signup' ? await signUp(email, password) : await signIn(email, password)
        if (!result.error) alert(`${mode === 'signup' ? 'Signed up' : 'Signed in'} successfully!`)
    }

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-3 w-64">
            <input
                type="email" placeholder="Email" value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-[#15171C] border border-[#22252B] rounded px-3 py-2 text-[#E6E8EB]"
            />
            <input
                type="password" placeholder="Password" value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-[#15171C] border border-[#22252B] rounded px-3 py-2 text-[#E6E8EB]"
            />
            <button type="submit" disabled={loading} className="bg-[#6C6FE8] text-white rounded px-3 py-2">
                {loading ? 'Loading...' : mode === 'signup' ? 'Sign Up' : 'Sign In'}
            </button>
            <button type="button" onClick={() => setMode(mode === 'signup' ? 'signin' : 'signup')} className="text-sm text-[#8B8F98]">
                {mode === 'signup' ? 'Have an account? Sign in' : "Need an account? Sign up"}
            </button>
            {error && <p className="text-red-400 text-sm">{error}</p>}
        </form>
    )
}