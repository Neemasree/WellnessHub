const mongoose = require('mongoose');

const moodEntrySchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  mood: {
    type: String,
    enum: ['great', 'good', 'okay', 'sad', 'sick', 'struggling'],
    required: true
  },
  moodScore: {
    type: Number,
    min: 1,
    max: 5,
    required: true
  },
  journalEntry: {
    type: String,
    default: ''
  },
  aiAnalysis: {
    detectedMood: String,
    moodScore: Number,
    emotionalState: String,
    primaryStressor: String,
    riskLevel: String,
    detectedIssues: [String],
    suggestions: [String],
    copingStrategies: [String],
    summary: String,
    isCrisis: { type: Boolean, default: false }
  },
  crisisLevel: {
    type: String,
    enum: ['NONE', 'MODERATE', 'HIGH', 'IMMEDIATE'],
    default: 'NONE'
  },
  source: {
    type: String,
    enum: ['login-checkin', 'daily-checkin', 'manual', 'journal-entry'],
    default: 'daily-checkin'
  }
}, { timestamps: true });

// Index for quick user mood queries
moodEntrySchema.index({ user: 1, createdAt: -1 });

module.exports = mongoose.model('MoodEntry', moodEntrySchema);
