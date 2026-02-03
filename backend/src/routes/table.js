const express = require('express');
const router = express.Router();
const { getLeagueTable } = require('../controllers/tableController');

// GET /api/table - Get league table
router.get('/', getLeagueTable);

module.exports = router;
