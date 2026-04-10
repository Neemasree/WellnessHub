const mongoose = require('mongoose');

const moodEntrySchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  mood: {
    type: String,
    enum: ['great', 'good', 'okay', 'sad', 'sick', 'struggling', 'crisis'],
    required: true
  },
  moodScore: {
    type: Number,
    min: 0,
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
    enum: ['login-checkin', 'daily-checkin', 'manual', 'journal-entry', 'panic-button'],
    default: 'daily-checkin'
  },
  isPanicActivation: {
    type: Boolean,
    default: false
  }
}, { timestamps: true });

// Index for quick user mood queries and crisis monitoring
moodEntrySchema.index({ user: 1, createdAt: -1 });
moodEntrySchema.index({ isPanicActivation: 1, createdAt: -1 }); // Track panic activations for admin
moodEntrySchema.index({ crisisLevel: 1, createdAt: -1 }); // Track crisis entries

module.exports = mongoose.model('MoodEntry', moodEntrySchema);
