const mongoose = require('mongoose');

const chatLogSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  messages: [
    {
      role: { type: String, enum: ['user', 'assistant', 'system'], required: true },
      content: { type: String, required: true },
      timestamp: { type: Date, default: Date.now },
      isCrisisResponse: { type: Boolean, default: false },
      isPanicActivation: { type: Boolean, default: false }
    }
  ],
  sessionId: {
    type: String,
    required: true
  },
  sessionTopic: String,
  hasCrisisContent: { type: Boolean, default: false },
  isPanicSession: { type: Boolean, default: false },
  moodTrendSnapshot: Number
}, { timestamps: true });

// Index for quick user session queries
chatLogSchema.index({ user: 1, sessionId: 1 });
chatLogSchema.index({ user: 1, createdAt: -1 });
chatLogSchema.index({ isPanicSession: 1, createdAt: -1 }); // Index panic sessions for admin monitoring

module.exports = mongoose.model('ChatLog', chatLogSchema);
