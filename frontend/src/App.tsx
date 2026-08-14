import { useState } from 'react'
import { AuthForm } from './features/auth/AuthForm'
import { OnboardingForm } from './features/onboarding/OnboardingForm'

function App() {
    const [step, setStep] = useState<'auth' | 'onboarding' | 'done'>('auth')

    return (
        <div className="min-h-screen bg-[#0D0E12] text-[#E6E8EB] flex items-center justify-center">
            {step === 'auth' && <AuthForm onSuccess={() => setStep('onboarding')} />}
            {step === 'onboarding' && <OnboardingForm onComplete={() => setStep('done')} />}
            {step === 'done' && <p>Onboarding complete! Check Supabase.</p>}
        </div>
    )
}

export default App