-- Bros Premier League - Complete Setup
-- Run this file with: psql -U postgres -f setup.sql

-- Create database (run separately if needed)
-- CREATE DATABASE bros_premier_league;

-- Connect to the database first, then run the rest
-- \c bros_premier_league;

-- Drop tables if they exist (for clean setup)
DROP TABLE IF EXISTS fixtures;
DROP TABLE IF EXISTS players;

-- Create players table
CREATE TABLE players (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Create fixtures table
CREATE TABLE fixtures (
    id SERIAL PRIMARY KEY,
    home_player_id INTEGER NOT NULL REFERENCES players(id) ON DELETE CASCADE,
    away_player_id INTEGER NOT NULL REFERENCES players(id) ON DELETE CASCADE,
    home_score INTEGER,
    away_score INTEGER,
    is_completed BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CHECK (home_player_id != away_player_id),
    CHECK (home_score IS NULL OR home_score >= 0),
    CHECK (away_score IS NULL OR away_score >= 0)
);

-- Create indexes for faster queries
CREATE INDEX idx_fixtures_home_player ON fixtures(home_player_id);
CREATE INDEX idx_fixtures_away_player ON fixtures(away_player_id);
CREATE INDEX idx_fixtures_completed ON fixtures(is_completed);

-- Add the players for Bros Premier League
INSERT INTO players (name) VALUES 
  ('Zuki'),
  ('Kalo'),
  ('Trieka'),
  ('Bomba'),
  ('Bodda'),
  ('Hadouta'),
  ('3ammeer'),
  ('Bahro'),
  ('Sasa');

-- Success message
SELECT 'Database setup complete!' as status;
SELECT COUNT(*) as player_count FROM players;
