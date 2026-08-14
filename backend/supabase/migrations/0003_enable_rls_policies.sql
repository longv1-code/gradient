-- Categories and milestones: readable by anyone logged in, not user-specific
alter table categories enable row level security;
alter table milestones enable row level security;

create policy "Categories are viewable by authenticated users"
    on categories for select
    to authenticated
    using (true);

create policy "Milestones are viewable by authenticated users"
    on milestones for select
    to authenticated
    using (true);

-- Progress and streaks: users can only see/edit their own rows
alter table user_milestone_progress enable row level security;
alter table streaks enable row level security;

create policy "Users can view their own progress"
    on user_milestone_progress for select
    to authenticated
    using (auth.uid() = user_id);

create policy "Users can insert their own progress"
    on user_milestone_progress for insert
    to authenticated
    with check (auth.uid() = user_id);

create policy "Users can update their own progress"
    on user_milestone_progress for update
    to authenticated
    using (auth.uid() = user_id);

create policy "Users can view their own streak"
    on streaks for select
    to authenticated
    using (auth.uid() = user_id);

create policy "Users can insert their own streak"
    on streaks for insert
    to authenticated
    with check (auth.uid() = user_id);

create policy "Users can update their own streak"
    on streaks for update
    to authenticated
    using (auth.uid() = user_id);