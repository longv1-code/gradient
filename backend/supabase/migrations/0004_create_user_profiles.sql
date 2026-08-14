create table user_profiles (
    user_id uuid references auth.users(id) primary key,
    stage text not null,
    target_role text not null default 'swe',
    coding_familiarity text not null,
    has_projects boolean not null,
    project_type text,
    has_resume boolean not null,
    has_networked boolean not null,
    currently_applying boolean not null,
    application_volume text,
    urgency text not null,
    prior_involvement text[] not null default '{}',
    known_languages text[] not null default '{}',
    created_at timestamptz not null default now()
);

alter table user_profiles enable row level security;

create policy "Users can view their own profile"
    on user_profiles for select
    to authenticated
    using (auth.uid() = user_id);

create policy "Users can insert their own profile"
    on user_profiles for insert
    to authenticated
    with check (auth.uid() = user_id);

create policy "Users can update their own profile"
    on user_profiles for update
    to authenticated
    using (auth.uid() = user_id);