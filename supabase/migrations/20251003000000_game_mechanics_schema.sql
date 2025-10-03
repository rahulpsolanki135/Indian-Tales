-- Game Mechanics Database Schema
-- Run this after existing migrations

-- Character Profiles table
CREATE TABLE IF NOT EXISTS character_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    level INTEGER DEFAULT 1,
    xp INTEGER DEFAULT 0,
    title TEXT DEFAULT 'Cultural Curious',
    avatar_style JSONB DEFAULT '{"region": "general", "style": "default", "baseColor": "#4A90E2"}',
    equipped_items JSONB DEFAULT '[]',
    skill_points JSONB DEFAULT '{"architecture": 0, "arts": 0, "music": 0, "cuisine": 0, "languages": 0}',
    total_play_time INTEGER DEFAULT 0, -- in minutes
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    last_active TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id)
);

-- Quests table
CREATE TABLE IF NOT EXISTS quests (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    type TEXT NOT NULL CHECK (type IN ('discovery', 'festival', 'artisan', 'state_explorer', 'daily_mission')),
    title TEXT NOT NULL,
    description TEXT NOT NULL,
    requirements JSONB DEFAULT '[]',
    rewards JSONB NOT NULL,
    difficulty TEXT CHECK (difficulty IN ('easy', 'medium', 'hard')) DEFAULT 'easy',
    estimated_time INTEGER DEFAULT 15, -- in minutes
    location TEXT, -- state/region
    unlock_level INTEGER DEFAULT 1,
    expires_at TIMESTAMP WITH TIME ZONE, -- for daily missions
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User Quest Progress table
CREATE TABLE IF NOT EXISTS user_quest_progress (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    quest_id UUID REFERENCES quests(id) ON DELETE CASCADE,
    status TEXT CHECK (status IN ('not_started', 'in_progress', 'completed', 'failed')) DEFAULT 'not_started',
    progress INTEGER DEFAULT 0, -- 0-100
    started_at TIMESTAMP WITH TIME ZONE,
    completed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, quest_id)
);

-- Avatar Items table
CREATE TABLE IF NOT EXISTS avatar_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    type TEXT CHECK (type IN ('clothing', 'accessory', 'jewelry', 'headwear')) NOT NULL,
    region TEXT NOT NULL,
    rarity TEXT CHECK (rarity IN ('common', 'rare', 'epic', 'legendary')) DEFAULT 'common',
    unlock_level INTEGER DEFAULT 1,
    image_url TEXT,
    description TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User Avatar Items (inventory)
CREATE TABLE IF NOT EXISTS user_avatar_items (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    item_id UUID REFERENCES avatar_items(id) ON DELETE CASCADE,
    is_equipped BOOLEAN DEFAULT false,
    unlocked_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, item_id)
);

-- Heritage Stamps Collection
CREATE TABLE IF NOT EXISTS heritage_stamps (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    site_name TEXT NOT NULL,
    site_type TEXT NOT NULL,
    state TEXT NOT NULL,
    image_url TEXT,
    description TEXT,
    rarity TEXT CHECK (rarity IN ('common', 'rare', 'epic', 'legendary')) DEFAULT 'common',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User Heritage Stamps
CREATE TABLE IF NOT EXISTS user_heritage_stamps (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    stamp_id UUID REFERENCES heritage_stamps(id) ON DELETE CASCADE,
    collected_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, stamp_id)
);

-- Festival Badges
CREATE TABLE IF NOT EXISTS festival_badges (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    festival_name TEXT NOT NULL,
    year INTEGER NOT NULL,
    region TEXT NOT NULL,
    badge_icon TEXT,
    requirements TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(festival_name, year, region)
);

-- User Festival Badges
CREATE TABLE IF NOT EXISTS user_festival_badges (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    badge_id UUID REFERENCES festival_badges(id) ON DELETE CASCADE,
    earned_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, badge_id)
);

-- Artifacts Collection
CREATE TABLE IF NOT EXISTS artifacts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    period TEXT NOT NULL,
    origin TEXT NOT NULL,
    description TEXT,
    model_3d_url TEXT,
    image_url TEXT,
    rarity TEXT CHECK (rarity IN ('common', 'rare', 'epic', 'legendary')) DEFAULT 'common',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User Artifacts
CREATE TABLE IF NOT EXISTS user_artifacts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    artifact_id UUID REFERENCES artifacts(id) ON DELETE CASCADE,
    discovered_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, artifact_id)
);

-- Recipe Collection
CREATE TABLE IF NOT EXISTS recipes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    dish_name TEXT NOT NULL,
    region TEXT NOT NULL,
    ingredients JSONB NOT NULL,
    instructions JSONB NOT NULL,
    difficulty TEXT CHECK (difficulty IN ('easy', 'medium', 'hard')) DEFAULT 'easy',
    cooking_time INTEGER, -- in minutes
    cultural_significance TEXT,
    image_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User Recipes
CREATE TABLE IF NOT EXISTS user_recipes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    recipe_id UUID REFERENCES recipes(id) ON DELETE CASCADE,
    unlocked_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, recipe_id)
);

-- Story Scrolls
CREATE TABLE IF NOT EXISTS story_scrolls (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    region TEXT NOT NULL,
    category TEXT CHECK (category IN ('folklore', 'legend', 'historical_tale', 'mythology')) NOT NULL,
    characters JSONB DEFAULT '[]',
    moral_lesson TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User Story Scrolls
CREATE TABLE IF NOT EXISTS user_story_scrolls (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    scroll_id UUID REFERENCES story_scrolls(id) ON DELETE CASCADE,
    unlocked_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, scroll_id)
);

-- Guilds
CREATE TABLE IF NOT EXISTS guilds (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL UNIQUE,
    state TEXT NOT NULL,
    description TEXT,
    level INTEGER DEFAULT 1,
    total_xp INTEGER DEFAULT 0,
    badge_url TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Guild Members
CREATE TABLE IF NOT EXISTS guild_members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    guild_id UUID REFERENCES guilds(id) ON DELETE CASCADE,
    role TEXT CHECK (role IN ('member', 'officer', 'leader')) DEFAULT 'member',
    contribution_xp INTEGER DEFAULT 0,
    joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, guild_id)
);

-- Guild Achievements
CREATE TABLE IF NOT EXISTS guild_achievements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    guild_id UUID REFERENCES guilds(id) ON DELETE CASCADE,
    name TEXT NOT NULL,
    description TEXT,
    icon_url TEXT,
    requirements TEXT,
    unlocked_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Heritage Duels
CREATE TABLE IF NOT EXISTS heritage_duels (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    player1_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    player2_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    category TEXT NOT NULL,
    status TEXT CHECK (status IN ('waiting', 'in_progress', 'completed')) DEFAULT 'waiting',
    winner_id UUID REFERENCES auth.users(id),
    questions JSONB NOT NULL,
    player1_answers JSONB DEFAULT '[]',
    player2_answers JSONB DEFAULT '[]',
    started_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    completed_at TIMESTAMP WITH TIME ZONE
);

-- Duel Questions Bank
CREATE TABLE IF NOT EXISTS duel_questions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    question TEXT NOT NULL,
    options JSONB NOT NULL,
    correct_answer INTEGER NOT NULL,
    difficulty TEXT CHECK (difficulty IN ('easy', 'medium', 'hard')) DEFAULT 'easy',
    category TEXT NOT NULL,
    explanation TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Coop Expeditions
CREATE TABLE IF NOT EXISTS coop_expeditions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    description TEXT,
    monument TEXT NOT NULL,
    max_players INTEGER DEFAULT 4,
    status TEXT CHECK (status IN ('recruiting', 'in_progress', 'completed')) DEFAULT 'recruiting',
    progress INTEGER DEFAULT 0, -- 0-100
    rewards JSONB NOT NULL,
    started_at TIMESTAMP WITH TIME ZONE,
    completed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Expedition Participants
CREATE TABLE IF NOT EXISTS expedition_participants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    expedition_id UUID REFERENCES coop_expeditions(id) ON DELETE CASCADE,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    joined_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    contribution_score INTEGER DEFAULT 0,
    UNIQUE(expedition_id, user_id)
);

-- AR Experiences
CREATE TABLE IF NOT EXISTS ar_experiences (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    type TEXT CHECK (type IN ('treasure_hunt', 'monument_builder', 'festival_simulator')) NOT NULL,
    name TEXT NOT NULL,
    description TEXT,
    location JSONB, -- {latitude, longitude, radius}
    requirements JSONB DEFAULT '[]',
    rewards JSONB NOT NULL,
    is_active BOOLEAN DEFAULT true,
    difficulty_level INTEGER DEFAULT 1,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User AR Experience Progress
CREATE TABLE IF NOT EXISTS user_ar_progress (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    experience_id UUID REFERENCES ar_experiences(id) ON DELETE CASCADE,
    status TEXT CHECK (status IN ('not_started', 'in_progress', 'completed')) DEFAULT 'not_started',
    progress INTEGER DEFAULT 0, -- 0-100
    completed_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, experience_id)
);

-- Achievements
CREATE TABLE IF NOT EXISTS achievements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    description TEXT,
    icon_url TEXT,
    rarity TEXT CHECK (rarity IN ('bronze', 'silver', 'gold', 'platinum')) DEFAULT 'bronze',
    requirements JSONB,
    max_progress INTEGER, -- for progressive achievements
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- User Achievements
CREATE TABLE IF NOT EXISTS user_achievements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    achievement_id UUID REFERENCES achievements(id) ON DELETE CASCADE,
    progress INTEGER DEFAULT 0,
    unlocked_at TIMESTAMP WITH TIME ZONE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, achievement_id)
);

-- Game Events for real-time notifications
CREATE TABLE IF NOT EXISTS game_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    type TEXT NOT NULL,
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    data JSONB,
    is_read BOOLEAN DEFAULT false,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Leaderboards (materialized view approach)
CREATE TABLE IF NOT EXISTS leaderboard_entries (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
    category TEXT NOT NULL, -- 'xp', 'quests_completed', 'collections', 'heritage_duels'
    period TEXT NOT NULL, -- 'daily', 'weekly', 'monthly', 'all_time'
    score INTEGER NOT NULL,
    rank INTEGER,
    period_start DATE NOT NULL,
    period_end DATE NOT NULL,
    calculated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    UNIQUE(user_id, category, period, period_start)
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_character_profiles_user_id ON character_profiles(user_id);
CREATE INDEX IF NOT EXISTS idx_user_quest_progress_user_id ON user_quest_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_user_quest_progress_status ON user_quest_progress(status);
CREATE INDEX IF NOT EXISTS idx_heritage_duels_status ON heritage_duels(status);
CREATE INDEX IF NOT EXISTS idx_guild_members_user_id ON guild_members(user_id);
CREATE INDEX IF NOT EXISTS idx_guild_members_guild_id ON guild_members(guild_id);
CREATE INDEX IF NOT EXISTS idx_game_events_user_id ON game_events(user_id);
CREATE INDEX IF NOT EXISTS idx_game_events_created_at ON game_events(created_at);
CREATE INDEX IF NOT EXISTS idx_leaderboard_entries_category_period ON leaderboard_entries(category, period, period_start);
CREATE INDEX IF NOT EXISTS idx_quests_type ON quests(type);
CREATE INDEX IF NOT EXISTS idx_quests_difficulty ON quests(difficulty);

-- Row Level Security (RLS) policies
ALTER TABLE character_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_quest_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_avatar_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_heritage_stamps ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_festival_badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_artifacts ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_recipes ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_story_scrolls ENABLE ROW LEVEL SECURITY;
ALTER TABLE guild_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_ar_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE game_events ENABLE ROW LEVEL SECURITY;

-- RLS Policies
CREATE POLICY "Users can view their own character profile" ON character_profiles FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can update their own character profile" ON character_profiles FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own character profile" ON character_profiles FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view their own quest progress" ON user_quest_progress FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can update their own quest progress" ON user_quest_progress FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own quest progress" ON user_quest_progress FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view their own avatar items" ON user_avatar_items FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can update their own avatar items" ON user_avatar_items FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own avatar items" ON user_avatar_items FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view their own collections" ON user_heritage_stamps FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own collections" ON user_heritage_stamps FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view their own festival badges" ON user_festival_badges FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own festival badges" ON user_festival_badges FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view their own artifacts" ON user_artifacts FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own artifacts" ON user_artifacts FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view their own recipes" ON user_recipes FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own recipes" ON user_recipes FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view their own story scrolls" ON user_story_scrolls FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own story scrolls" ON user_story_scrolls FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view their own guild membership" ON guild_members FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can view their own ar progress" ON user_ar_progress FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can update their own ar progress" ON user_ar_progress FOR UPDATE USING (auth.uid() = user_id);
CREATE POLICY "Users can insert their own ar progress" ON user_ar_progress FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view their own achievements" ON user_achievements FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can view their own game events" ON game_events FOR SELECT USING (auth.uid() = user_id);

-- Allow read access to public game content
CREATE POLICY "Public read access for quests" ON quests FOR SELECT USING (true);
CREATE POLICY "Public read access for avatar items" ON avatar_items FOR SELECT USING (true);
CREATE POLICY "Public read access for heritage stamps" ON heritage_stamps FOR SELECT USING (true);
CREATE POLICY "Public read access for festival badges" ON festival_badges FOR SELECT USING (true);
CREATE POLICY "Public read access for artifacts" ON artifacts FOR SELECT USING (true);
CREATE POLICY "Public read access for recipes" ON recipes FOR SELECT USING (true);
CREATE POLICY "Public read access for story scrolls" ON story_scrolls FOR SELECT USING (true);
CREATE POLICY "Public read access for guilds" ON guilds FOR SELECT USING (true);
CREATE POLICY "Public read access for ar experiences" ON ar_experiences FOR SELECT USING (true);
CREATE POLICY "Public read access for achievements" ON achievements FOR SELECT USING (true);
CREATE POLICY "Public read access for duel questions" ON duel_questions FOR SELECT USING (true);
CREATE POLICY "Public read access for leaderboards" ON leaderboard_entries FOR SELECT USING (true);