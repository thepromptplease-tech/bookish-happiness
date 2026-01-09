-- Create a table for public profiles
create table profiles (
  id uuid references auth.users not null primary key,
  handle text unique,
  bio text,
  avatar_color text,
  role text default 'user',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  
  -- Extra fields to match User type
  ig_link text,
  location text,
  website text,
  followers_count int default 0,
  earnings_balance numeric default 0,
  earnings_lifetime numeric default 0,
  earnings_last_month numeric default 0
);

-- Set up Row Level Security (RLS)
alter table profiles enable row level security;

create policy "Public profiles are viewable by everyone."
  on profiles for select
  using ( true );

create policy "Users can insert their own profile."
  on profiles for insert
  with check ( auth.uid() = id );

create policy "Users can update own profile."
  on profiles for update
  using ( auth.uid() = id );

-- Create a table for posts
create table posts (
  id uuid default gen_random_uuid() primary key,
  creator_id uuid references profiles(id) not null,
  title text,
  image_url text,
  prompt_text text,
  category text,
  tags text[],
  model_tags text[],
  views int default 0,
  copies int default 0,
  likes int default 0,
  is_sponsored boolean default false,
  sponsored_brand text,
  collection text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

alter table posts enable row level security;

create policy "Posts are viewable by everyone."
  on posts for select
  using ( true );

create policy "Users can insert their own posts."
  on posts for insert
  with check ( auth.uid() = creator_id );

create policy "Users can update their own posts."
  on posts for update
  using ( auth.uid() = creator_id );

-- Create a table for follows
create table follows (
  follower_id uuid references profiles(id) not null,
  following_id uuid references profiles(id) not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  primary key (follower_id, following_id)
);

alter table follows enable row level security;

create policy "Follows are viewable by everyone."
  on follows for select
  using ( true );

create policy "Users can follow others."
  on follows for insert
  with check ( auth.uid() = follower_id );

create policy "Users can unfollow."
  on follows for delete
  using ( auth.uid() = follower_id );

-- Create a table for likes
create table post_likes (
  user_id uuid references profiles(id) not null,
  post_id uuid references posts(id) not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  primary key (user_id, post_id)
);

alter table post_likes enable row level security;

create policy "Likes are viewable by everyone."
  on post_likes for select
  using ( true );

create policy "Users can like posts."
  on post_likes for insert
  with check ( auth.uid() = user_id );

create policy "Users can unlike posts."
  on post_likes for delete
  using ( auth.uid() = user_id );

-- Function to handle new user creation
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, handle, avatar_color, role)
  values (
    new.id,
    split_part(new.email, '@', 1), -- Default handle from email
    '#3b82f6', -- Default blue color
    coalesce(new.raw_user_meta_data->>'role', 'user') -- Use metadata role or default to user
  );
  return new;
end;
$$ language plpgsql security definer;

-- Trigger to call the function on new user creation
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
