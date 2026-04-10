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
  emergencyContacts: [
    {
      name: {
        type: String,
        required: true,
        trim: true
      },
      relationship: {
        type: String,
        enum: ['friend', 'family', 'partner', 'counselor', 'mentor', 'other'],
        default: 'friend'
      },
      phone: {
        type: String,
        required: true,
        trim: true
      },
      email: {
        type: String,
        trim: true,
        lowercase: true
      },
      addedAt: {
        type: Date,
        default: Date.now
      }
    }
  ],
  analytics: {
    panicCount: { type: Number, default: 0 },
    streak: { type: Number, default: 0 },
    lastCheckinDate: { type: String },
    lastPanicActivation: { type: Date }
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
