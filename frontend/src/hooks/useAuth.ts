import { useState } from 'react'
import { supabase } from '../lib/supabase'

export function useAuth() {
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const signUp = async (email: string, password: string) => {
        setLoading(true)
        setError(null)
        const { data, error } = await supabase.auth.signUp({ email, password })
        setLoading(false)
        if (error) setError(error.message)
        return { data, error }
    }

    const signIn = async (email: string, password: string) => {
        setLoading(true)
        setError(null)
        const { data, error } = await supabase.auth.signInWithPassword({ email, password })
        setLoading(false)
        if (error) setError(error.message)
        return { data, error }
    }

    return { signUp, signIn, loading, error }
}