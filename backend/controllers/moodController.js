const MoodEntry = require('../models/MoodEntry');
const User = require('../models/User');

// @POST /api/mood
const createMoodEntry = async (req, res) => {
  try {
    const { mood, journalEntry } = req.body;
    const moodScoreMap = { great: 5, good: 4, okay: 3, sad: 2, sick: 2, struggling: 1 };
    const moodScore = moodScoreMap[mood] || 3;

    const entry = await MoodEntry.create({
      user: req.user._id,
      mood,
      moodScore,
      journalEntry: journalEntry || '',
      source: 'daily-checkin'
    });

    // Update user's streak and current mood
    const today = new Date().toISOString().split('T')[0];
    await User.findByIdAndUpdate(req.user._id, {
      'currentMood.mood': mood,
      'currentMood.moodScore': moodScore,
      'currentMood.updatedAt': new Date(),
      'analytics.lastCheckinDate': today
    });

    res.status(201).json({ success: true, entry });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error saving mood' });
  }
};

// @GET /api/mood/history
const getMoodHistory = async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 30;
    const entries = await MoodEntry.find({ user: req.user._id })
      .sort({ createdAt: -1 })
      .limit(limit);

    res.json({ success: true, entries });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error fetching mood history' });
  }
};

// @GET /api/mood/stats
const getMoodStats = async (req, res) => {
  try {
    const entries = await MoodEntry.find({ user: req.user._id }).sort({ createdAt: -1 }).limit(30);
    const scores = entries.map(e => e.moodScore);
    const avg = scores.length ? scores.reduce((a, b) => a + b, 0) / scores.length : 3;

    const moodCounts = entries.reduce((acc, e) => {
      acc[e.mood] = (acc[e.mood] || 0) + 1;
      return acc;
    }, {});

    res.json({ success: true, stats: { average: Math.round(avg * 10) / 10, total: entries.length, moodCounts, recent: entries.slice(0, 7) } });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Error fetching mood stats' });
  }
};

module.exports = { createMoodEntry, getMoodHistory, getMoodStats };
