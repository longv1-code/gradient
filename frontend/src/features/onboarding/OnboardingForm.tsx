import { useState } from 'react'
import type { SubmitEventHandler } from 'react'
import { useUserProfile } from '../../hooks/useUserProfile'
import type { UserProfile } from '../../types/user'

export function OnboardingForm({ onComplete }: { onComplete: () => void }) {
    const [stage, setStage] = useState<UserProfile['stage']>('college')
    const [codingFamiliarity, setCodingFamiliarity] = useState<UserProfile['coding_familiarity']>('can_build_small_programs')
    const [hasProjects, setHasProjects] = useState(false)
    const [projectType, setProjectType] = useState<NonNullable<UserProfile['project_type']>>('tutorial')
    const [hasResume, setHasResume] = useState(false)
    const [hasNetworked, setHasNetworked] = useState(false)
    const [currentlyApplying, setCurrentlyApplying] = useState(false)
    const [applicationVolume, setApplicationVolume] = useState<NonNullable<UserProfile['application_volume']>>('none')
    const [urgency, setUrgency] = useState<UserProfile['urgency']>('building')
    const [priorInvolvement, setPriorInvolvement] = useState<UserProfile['prior_involvement']>([])
    const [knownLanguages, setKnownLanguages] = useState<string[]>([])
    const [otherLanguage, setOtherLanguage] = useState('')

    const { saveProfile, loading, error } = useUserProfile()

    const toggleInvolvement = (val: 'internship' | 'tech_job' | 'leadership_org') => {
        setPriorInvolvement((prev) =>
        prev.includes(val) ? prev.filter((v) => v !== val) : [...prev.filter((v) => v !== 'none'), val]
        )
    }

    const toggleLanguage = (val: string) => {
        setKnownLanguages((prev) => (prev.includes(val) ? prev.filter((v) => v !== val) : [...prev, val]))
    }

    const handleSubmit: SubmitEventHandler<HTMLFormElement> = async (e) => {
        e.preventDefault()
        const finalLanguages = knownLanguages
            .filter((l) => l !== 'Other')
            .concat(knownLanguages.includes('Other') && otherLanguage.trim() ? [otherLanguage.trim()] : [])
        const result = await saveProfile({
            stage,
            target_role: 'swe',
            coding_familiarity: codingFamiliarity,
            has_projects: hasProjects,
            project_type: hasProjects ? projectType : null,
            has_resume: hasResume,
            has_networked: hasNetworked,
            currently_applying: currentlyApplying,
            application_volume: currentlyApplying ? applicationVolume : null,
            urgency,
            prior_involvement: priorInvolvement.length ? priorInvolvement : ['none'],
            known_languages: finalLanguages.length ? finalLanguages : ['none'],
        })

        if (!result.error) onComplete()
    }

    const selectClass = "w-full bg-[#15171C] border border-[#22252B] rounded px-3 py-2 text-[#E6E8EB] mt-1"
    const labelClass = "text-sm text-[#8B8F98]"

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-96">
        <div>
            <label className={labelClass}>What stage are you at?</label>
            <select value={stage} onChange={(e) => setStage(e.target.value as UserProfile['stage'])} className={selectClass}>
                <option value="before_hs">Before high school</option>
                <option value="hs">High school</option>
                <option value="college">College</option>
                <option value="post_grad">Post-grad / self-taught</option>
            </select>
        </div>

        <div>
            <label className={labelClass}>How would you describe your coding ability?</label>
            <select value={codingFamiliarity} onChange={(e) => setCodingFamiliarity(e.target.value as UserProfile['coding_familiarity'])} className={selectClass}>
                <option value="never_coded">Never written code before</option>
                <option value="knows_syntax">Know basic syntax, haven't built anything real</option>
                <option value="can_build_small_programs">Can write small programs/scripts on my own</option>
                <option value="comfortable_no_dsa">Comfortable with data structures & OOP, no DSA practice yet</option>
                <option value="has_practiced_dsa">Already practiced DSA / interview-style problems</option>
            </select>
        </div>

        <div>
            <label className={labelClass}>Do you have any projects?</label>
            <select value={hasProjects ? 'yes' : 'no'} onChange={(e) => setHasProjects(e.target.value === 'yes')} className={selectClass}>
                <option value="no">No</option>
                <option value="yes">Yes</option>
            </select>
        </div>

        {hasProjects && (
            <div>
                <label className={labelClass}>What kind of projects?</label>
                <select value={projectType} onChange={(e) => setProjectType(e.target.value as NonNullable<UserProfile['project_type']>)} className={selectClass}>
                    <option value="tutorial">Followed tutorials</option>
                    <option value="static_html_css">Static HTML/CSS sites</option>
                    <option value="modern_stack">Modern stack (React, databases, APIs, etc.)</option>
                </select>
            </div>
        )}

        <div>
            <label className={labelClass}>Do you have a resume?</label>
            <select value={hasResume ? 'yes' : 'no'} onChange={(e) => setHasResume(e.target.value === 'yes')} className={selectClass}>
                <option value="no">No</option>
                <option value="yes">Yes</option>
            </select>
        </div>

        <div>
            <label className={labelClass}>Have you networked before (coffee chats, career fairs, etc.)?</label>
            <select value={hasNetworked ? 'yes' : 'no'} onChange={(e) => setHasNetworked(e.target.value === 'yes')} className={selectClass}>
                <option value="no">No</option>
                <option value="yes">Yes</option>
            </select>
        </div>

        <div>
            <label className={labelClass}>Are you currently applying to roles?</label>
            <select value={currentlyApplying ? 'yes' : 'no'} onChange={(e) => setCurrentlyApplying(e.target.value === 'yes')} className={selectClass}>
                <option value="no">No</option>
                <option value="yes">Yes</option>
            </select>
        </div>

        {currentlyApplying && (
            <div>
                <label className={labelClass}>About how many applications so far?</label>
                <select value={applicationVolume} onChange={(e) => setApplicationVolume(e.target.value as NonNullable<UserProfile['application_volume']>)} className={selectClass}>
                    <option value="none">0 — haven't sent any yet</option>
                    <option value="1_25">1–25</option>
                    <option value="26_100">26–100</option>
                    <option value="101_300">101–300</option>
                    <option value="300_plus">300+</option>
                </select>
            </div>
        )}

        <div>
            <label className={labelClass}>How urgent is this for you?</label>
            <select value={urgency} onChange={(e) => setUrgency(e.target.value as UserProfile['urgency'])} className={selectClass}>
                <option value="exploring">Just exploring</option>
                <option value="building">Building toward it</option>
                <option value="need_soon">Need a role soon</option>
            </select>
        </div>

        <div>
            <label className={labelClass}>Have you had any of these? (check all that apply)</label>
            <div className="flex flex-col gap-1 mt-1">
            {(['internship', 'tech_job', 'leadership_org'] as const).map((val) => (
                <label key={val} className="flex items-center gap-2 text-[#E6E8EB]">
                <input type="checkbox" checked={priorInvolvement.includes(val)} onChange={() => toggleInvolvement(val)} />
                {val === 'internship' ? 'Internship' : val === 'tech_job' ? 'Tech-related job' : 'Leadership / org involvement'}
                </label>
            ))}
            </div>
        </div>

        <div>
            <label className={labelClass}>Which languages are you familiar with? (check all that apply)</label>
            <div className="flex flex-col gap-1 mt-1">
                {['Python', 'JavaScript/TypeScript', 'Java', 'C++', 'C', 'Other'].map((lang) => (
                <label key={lang} className="flex items-center gap-2 text-[#E6E8EB]">
                    <input type="checkbox" checked={knownLanguages.includes(lang)} onChange={() => toggleLanguage(lang)} />
                    {lang}
                </label>
                ))}
            </div>
            {knownLanguages.includes('Other') && (
                <input
                type="text"
                placeholder="Which other language(s)?"
                value={otherLanguage}
                onChange={(e) => setOtherLanguage(e.target.value)}
                className={selectClass + " mt-2"}
                />
            )}
        </div>

        <button type="submit" disabled={loading} className="bg-[#6C6FE8] text-white rounded px-3 py-2">
            {loading ? 'Saving...' : 'Continue'}
        </button>
        {error && <p className="text-red-400 text-sm">{error}</p>}
        </form>
    )
}