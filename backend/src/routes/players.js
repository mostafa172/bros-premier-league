const express = require('express');
const router = express.Router();
const { getAllPlayers, addPlayer } = require('../controllers/playersController');

// GET /api/players - Get all players
router.get('/', getAllPlayers);

// POST /api/players - Add a new player
router.post('/', addPlayer);

module.exports = router;
