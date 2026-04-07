const express = require('express');
const router = express.Router();
const { getDashboardPlan } = require('../controllers/aiController');
const { protect } = require('../middleware/auth');

router.get('/', protect, getDashboardPlan);

module.exports = router;
