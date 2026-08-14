create table categories (
    id uuid primary key default gen_random_uuid(),
    name text not null,
    sort_order int not null
);

create table milestones (
    id uuid primary key default gen_random_uuid(),
    category_id uuid references categories(id) not null,
    title text not null,
    description text,
    filter_tags text[] not null default '{}'
);

create table user_milestone_progress (
    user_id uuid references auth.users(id) not null,
    milestone_id uuid references milestones(id) not null,
    completed_at timestamptz,
    primary key (user_id, milestone_id)
);

create table streaks (
    user_id uuid references auth.users(id) primary key,
    current_streak int not null default 0,
    last_check_in date
);