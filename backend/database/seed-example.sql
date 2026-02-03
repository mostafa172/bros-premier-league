-- Example seed data for Bros Premier League
-- Customize player names as needed

-- Add players
INSERT INTO players (name) VALUES 
  ('John'),
  ('Mike'),
  ('David'),
  ('Alex'),
  ('Chris'),
  ('Tom');

-- Note: After adding players, generate fixtures using the API:
-- curl -X POST http://localhost:3001/api/fixtures/generate

-- Or manually add some example scores for testing:
-- UPDATE fixtures SET home_score = 3, away_score = 1, is_completed = true WHERE id = 1;
-- UPDATE fixtures SET home_score = 2, away_score = 2, is_completed = true WHERE id = 2;
