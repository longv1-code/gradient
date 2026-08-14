export interface UserProfile {
    user_id: string
    stage: 'before_hs' | 'hs' | 'college' | 'post_grad'
    target_role: 'swe'
    coding_familiarity: 'never_coded' | 'knows_syntax' | 'can_build_small_programs' | 'comfortable_no_dsa' | 'has_practiced_dsa'
    has_projects: boolean
    project_type: 'tutorial' | 'static_html_css' | 'modern_stack' | null
    has_resume: boolean
    has_networked: boolean
    currently_applying: boolean
    application_volume: 'none' | '1_25' | '26_100' | '101_300' | '300_plus' | null
    urgency: 'exploring' | 'building' | 'need_soon'
    prior_involvement: ('internship' | 'tech_job' | 'leadership_org' | 'none')[]
    known_languages: string[]
    created_at?: string
}