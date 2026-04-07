const express = require('express');
const router = express.Router();
const { createMoodEntry, getMoodHistory, getMoodStats } = require('../controllers/moodController');
const { protect } = require('../middleware/auth');

router.post('/', protect, createMoodEntry);
router.get('/history', protect, getMoodHistory);
router.get('/stats', protect, getMoodStats);

module.exports = router;
