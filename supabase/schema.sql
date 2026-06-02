-- Profiles
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  email text,
  role text default 'student',
  avatar_url text,
  created_at timestamptz default now()
);
alter table public.profiles enable row level security;
create policy "Public profiles are viewable by everyone" on public.profiles for select using (true);
create policy "Users can update own profile" on public.profiles for update using (auth.uid() = id);

-- Courses
create table public.courses (
  id uuid default gen_random_uuid() primary key,
  slug text unique not null,
  title text not null,
  description text,
  long_description text,
  image_url text,
  price decimal(10,2) default 0,
  original_price decimal(10,2),
  currency text default 'KES',
  level text default 'All Levels',
  duration text,
  lessons_count int default 0,
  students_count int default 0,
  category text,
  is_published boolean default true,
  created_at timestamptz default now()
);
alter table public.courses enable row level security;
create policy "Courses are viewable by everyone" on public.courses for select using (true);
create policy "Admins can manage courses" on public.courses for all using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);

-- Enrollments
create table public.enrollments (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade,
  course_id uuid references public.courses(id) on delete cascade,
  enrolled_at timestamptz default now(),
  unique(user_id, course_id)
);
alter table public.enrollments enable row level security;
create policy "Users can view own enrollments" on public.enrollments for select using (auth.uid() = user_id);
create policy "Users can enroll" on public.enrollments for insert with check (auth.uid() = user_id);

-- Blog Posts
create table public.posts (
  id uuid default gen_random_uuid() primary key,
  slug text unique not null,
  title text not null,
  excerpt text,
  content text,
  image_url text,
  category text,
  author text default 'Aven Team',
  published_at timestamptz default now(),
  is_published boolean default true,
  created_at timestamptz default now()
);
alter table public.posts enable row level security;
create policy "Posts are viewable by everyone" on public.posts for select using (is_published = true);
create policy "Admins can manage posts" on public.posts for all using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);

-- Contact messages
create table public.contact_messages (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  email text not null,
  message text not null,
  created_at timestamptz default now()
);
alter table public.contact_messages enable row level security;
create policy "Anyone can send a message" on public.contact_messages for insert with check (true);
create policy "Admins can view messages" on public.contact_messages for select using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);

-- Newsletter
create table public.newsletter (
  id uuid default gen_random_uuid() primary key,
  email text unique not null,
  created_at timestamptz default now()
);
alter table public.newsletter enable row level security;
create policy "Anyone can subscribe" on public.newsletter for insert with check (true);

-- Trigger: auto-create profile on signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, email)
  values (new.id, new.raw_user_meta_data->>'full_name', new.email);
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Seed: Courses
insert into public.courses (slug, title, description, price, original_price, currency, level, duration, lessons_count, students_count, category) values
('ai-automation-for-businesses', 'AI & Automation for Businesses', 'Learn how to use AI tools and automation systems to improve productivity, marketing, and business operations.', 12, 15, 'KES', 'Intermediate', '8 hours', 12, 2, 'Technology'),
('leadership-confidence-strategy', 'Leadership: Confidence, Strategy & Impact', 'Develop the mindset, strategy, and communication skills to lead teams and organisations with confidence.', 1, null, 'KES', 'All Levels', '200 hours', 4, 5, 'Leadership'),
('digital-marketing-social-media', 'Digital Marketing & Social Media Growth', 'Master digital marketing strategies, social media growth tactics, and content creation for modern brands.', 2500, 3500, 'KES', 'Beginner', '12 hours', 18, 12, 'Marketing'),
('brand-strategy-positioning', 'Brand Strategy & Positioning for Growth', 'Build a powerful, differentiated brand that attracts the right audience and drives long-term business growth.', 1800, 2500, 'KES', 'Intermediate', '10 hours', 14, 8, 'Branding'),
('data-analytics-business', 'Data Analytics for Smarter Business Decisions', 'Use data to drive strategic decisions, understand customer behaviour, and optimise business performance.', 3000, 4000, 'KES', 'Intermediate', '15 hours', 20, 6, 'Analytics'),
('project-management-productivity', 'Project Management & Team Productivity', 'Master project management frameworks, team coordination, and productivity systems that deliver results.', 2000, 2800, 'KES', 'All Levels', '10 hours', 16, 9, 'Management'),
('business-communication-skills', 'Business Communication & Client Relations', 'Master professional communication, negotiation, and relationship management to grow your career and business.', 1500, 2000, 'KES', 'Beginner', '8 hours', 12, 14, 'Communication');

-- Seed: Blog Posts
insert into public.posts (slug, title, excerpt, content, image_url, category, author, published_at) values
('digital-skill-development-21st-century', 'Digital Skill Development in the 21st Century', 'In a world shaped by constant technological evolution, digital skills have shifted from optional perks to essential lifelines for anyone navigating career growth.', 'In a world shaped by constant technological evolution, digital skills have shifted from optional perks to essential lifelines for anyone navigating career growth, entrepreneurship, and meaningful participation in the global economy. The job market no longer rewards only academic certificates; it demands adaptability, continuous learning, and proficiency with digital tools, platforms, and ways of working.', '/blog-1.jpg', 'Innovation & Technology', 'Aven Team', '2026-02-01'),
('rise-of-ai-in-personal-development', 'The Rise of AI in Personal Development', 'Artificial Intelligence has evolved from a highly specialized computational field into a pervasive force that shapes people daily decisions, habits, and aspirations.', 'Artificial Intelligence (AI) has evolved from a highly specialized computational field into a pervasive force that shapes people''s daily decisions, habits, and aspirations. In the last decade, scholars and technologists have increasingly recognized AI''s capacity to enhance individual self-development by providing deeper self-understanding, personalized learning, and behavioral insights at scales previously impossible.', '/blog-2.jpg', 'Innovation & Technology', 'Innocent Clay', '2025-11-25'),
('leadership-mindset-transformative-strategies', 'Leadership & Mindset: Five Transformative Strategies', 'In today''s fast-moving world, leadership is no longer defined solely by job titles or authority. It has evolved into a way of thinking and responding to challenges.', 'In today''s fast-moving and increasingly complex world, leadership is no longer defined solely by job titles, authority, or organizational hierarchy. Leadership has evolved into a way of thinking, a way of responding to challenges, and a way of influencing outcomes through intentional action. It is as much an internal discipline as it is an external practice.', '/blog-3.jpg', 'Personal Growth', 'Aven Team', '2025-11-24');
