const express = require('express');
const router = express.Router();
const { 
  getAllFixtures, 
  updateFixtureScore, 
  generateFixtures 
} = require('../controllers/fixturesController');

// GET /api/fixtures - Get all fixtures (with optional filters)
router.get('/', getAllFixtures);

// PUT /api/fixtures/:id/score - Update fixture score
router.put('/:id/score', updateFixtureScore);

// POST /api/fixtures/generate - Generate all fixtures
router.post('/generate', generateFixtures);

module.exports = router;
