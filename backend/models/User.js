const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Name is required'],
    trim: true
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: 6,
    select: false
  },
  university: {
    type: String,
    default: ''
  },
  yearOfStudy: {
    type: String,
    default: ''
  },
  assessment: {
    stress: { type: String, default: 'moderately_stressed' },
    exams: { type: String, default: 'no_exams' },
    challenges: { type: String, default: 'no_challenges' },
    completedAt: { type: Date }
  },
  currentMood: {
    mood: { type: String, default: 'okay' },
    moodScore: { type: Number, default: 3 },
    updatedAt: { type: Date }
  },
  analytics: {
    panicCount: { type: Number, default: 0 },
    streak: { type: Number, default: 0 },
    lastCheckinDate: { type: String }
  }
}, { timestamps: true });

userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
