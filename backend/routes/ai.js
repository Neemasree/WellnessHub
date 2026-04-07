const express = require('express');
const router = express.Router();
const { analyzeMood, chat, getDashboardPlan } = require('../controllers/aiController');
const { protect } = require('../middleware/auth');

router.post('/analyze-mood', protect, analyzeMood);
router.post('/chat', protect, chat);
router.get('/dashboard-plan', protect, getDashboardPlan);

module.exports = router;
