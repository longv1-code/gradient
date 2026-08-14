import { useState } from 'react'
import { supabase } from '../lib/supabase'
import type { UserProfile } from '../types/user'

export function useUserProfile() {
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const saveProfile = async (profile: Omit<UserProfile, 'user_id'>) => {
        setLoading(true)
        setError(null)
        const { data: userData } = await supabase.auth.getUser()
        if (!userData.user) {
            setError('Not logged in')
            setLoading(false)
            return { error: 'Not logged in' }
        }
        const { data, error } = await supabase
            .from('user_profiles')
            .upsert({ user_id: userData.user.id, ...profile })
            .select()
            .single()
        setLoading(false)
        if (error) setError(error.message)
        return { data, error }
    }

    return { saveProfile, loading, error }
}