const express = require('express');
const router = express.Router();
const { analyzeMood, chat, getDashboardPlan, panicButtonActivation } = require('../controllers/aiController');
const { protect } = require('../middleware/auth');

router.post('/analyze-mood', protect, analyzeMood);
router.post('/chat', protect, chat);
router.get('/dashboard-plan', protect, getDashboardPlan);
router.post('/panic-button', protect, panicButtonActivation);

module.exports = router;
