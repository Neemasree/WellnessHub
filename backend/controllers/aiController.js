const { GoogleGenerativeAI } = require('@google/generative-ai');
const User = require('../models/User');
const MoodEntry = require('../models/MoodEntry');
const ChatLog = require('../models/ChatLog');
const AIModel = require('../models/AIModel'); // Local trained model

const getGenAI = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'your_gemini_api_key_here') {
    return null;
  }
  return new GoogleGenerativeAI(apiKey);
};

// Crisis detection keywords
const CRISIS_KEYWORDS = {
  immediate: ['suicide', 'kill myself', 'want to die', 'end my life', 'slit wrists', 'overdose', 'jump off', 'stab myself'],
  high: ['can\'t take it anymore', 'no point living', 'everyone would be better', 'worthless', 'burden', 'desperate', 'hopeless situation'],
  moderate: ['hurting myself', 'self harm', 'cutting', 'unsafe', 'danger', 'panic attack', 'can\'t breathe']
};

// Detect crisis level
const detectCrisisLevel = (text) => {
  const lower = text.toLowerCase();
  if (CRISIS_KEYWORDS.immediate.some(kw => lower.includes(kw))) return 'IMMEDIATE';
  if (CRISIS_KEYWORDS.high.some(kw => lower.includes(kw))) return 'HIGH';
  if (CRISIS_KEYWORDS.moderate.some(kw => lower.includes(kw))) return 'MODERATE';
  return 'NONE';
};

// Get crisis response
const getCrisisResponse = (level) => {
  const responses = {
    IMMEDIATE: `
🚨 **I'm concerned about your safety.** Your feelings are valid, but I'm not equipped to handle this alone.
      
**Please reach out to professional help immediately:**
- **National Suicide Prevention Lifeline:** 988 (US)
- **Crisis Text Line:** Text HOME to 741741
- **International Association for Suicide Prevention:** https://www.iasp.info/resources/Crisis_Centres/
- **Emergency Services:** 911 (US) or your local emergency number

Tell a trusted friend, family member, or counselor right now. Your life matters. 💙
    `,
    HIGH: `
I hear that you're in deep pain. **These thoughts you're having are a symptom of your current distress**, not the truth about your worth.
    
**Please consider:**
- Speaking to a school counselor or therapist today
- Calling a crisis line: 988 (US), 1-800-SUICIDE, or Crisis Text Home → 741741
- Telling a trusted person how you're feeling
- Going to your nearest emergency room if thoughts escalate

You deserve professional support. I'm here to listen, but trained professionals can give you what you need. 💙
    `,
    MODERATE: `
I'm glad you shared this with me. What you're experiencing requires professional support.

**Please reach out to:**
- Your university counseling center
- A mental health therapist
- Your doctor
- A trusted mentor or R.A.

**In the meantime:**
- Try grounding: Name 5 things you see, 4 you feel, 3 you hear, 2 you smell, 1 you taste
- Call someone you trust
- Move your body—walk, stretch, or jump

You're not alone in this. Professional help is available and effective. 💙
    `
  };
  return responses[level] || '';
};

// Enhanced mood analysis
const analyzeMoodWithContext = (text, moodScore, assessment) => {
  const lower = text.toLowerCase();
  
  // Emotional keywords
  const emotionalMarkers = {
    anxiety: ['anxious', 'anxiety', 'nervous', 'worried', 'panic', 'racing thoughts', 'can\'t breathe'],
    overwhelm: ['overwhelmed', 'too much', 'can\'t handle', 'drowning', 'burnt out', 'exhausted'],
    isolation: ['alone', 'lonely', 'no one', 'disconnected', 'misunderstood', 'isolated'],
    hopelessness: ['hopeless', 'no point', 'never get better', 'stuck', 'trapped', 'give up'],
    academicStress: ['exam', 'grades', 'assignment', 'deadline', 'fail', 'pressure', 'test'],
    social: ['friend', 'relation', 'conflict', 'argue', 'betrayed', 'rejected']
  };

  const detectedIssues = Object.keys(emotionalMarkers).filter(
    issue => emotionalMarkers[issue].some(kw => lower.includes(kw))
  );

  return {
    detectedIssues,
    severity: moodScore <= 2 ? 'HIGH' : moodScore === 3 ? 'MODERATE' : 'LOW'
  };
};

// Enhanced rule-based mood analysis with context
const ruleBasedMoodAnalysis = (journalText, user) => {
  const text = journalText.toLowerCase();
  let mood = 'okay';
  let moodScore = 3;

  const positiveWords = ['happy', 'great', 'excited', 'good', 'wonderful', 'amazing', 'fantastic', 'joy', 'love', 'confident', 'proud', 'grateful', 'blessed'];
  const negativeWords = ['sad', 'depressed', 'anxious', 'stressed', 'worried', 'tired', 'exhausted', 'overwhelmed', 'frustrated', 'irritated', 'angry'];
  const veryNegativeWords = ['suicidal', 'hopeless', 'cant go on', "can't cope", 'want to die', 'no point', 'give up'];

  const positiveCount = positiveWords.filter(w => text.includes(w)).length;
  const negativeCount = negativeWords.filter(w => text.includes(w)).length;
  const veryNegativeCount = veryNegativeWords.filter(w => text.includes(w)).length;

  if (veryNegativeCount > 0) { mood = 'struggling'; moodScore = 1; }
  else if (negativeCount >= 3) { mood = 'sad'; moodScore = 2; }
  else if (negativeCount >= 1 && positiveCount === 0) { mood = 'sad'; moodScore = 2; }
  else if (positiveCount >= 3) { mood = 'great'; moodScore = 5; }
  else if (positiveCount >= 1) { mood = 'good'; moodScore = 4; }

  const assessment = user.assessment || {};
  const contextAnalysis = analyzeMoodWithContext(journalText, moodScore, assessment);
  
  let riskLevel = 'Low';
  let suggestions = [];

  if (moodScore <= 2 || assessment.stress === 'very_stressed') {
    riskLevel = 'High';
    if (contextAnalysis.detectedIssues.includes('academicStress')) {
      suggestions = ['Break assignments into tiny 15-min chunks', 'Reach out to professor for extension/help', 'Form a study group for accountability'];
    } else if (contextAnalysis.detectedIssues.includes('anxiety')) {
      suggestions = ['Use 4-7-8 breathing (inhale-4, hold-7, exhale-8)', 'Ground yourself: 5 senses technique', 'Reach out to counseling for support'];
    } else {
      suggestions = ['Take a 5-minute breathing break', 'Reach out to a trusted friend or counselor', 'Focus only on 3 must-do tasks today'];
    }
  } else if (moodScore === 3 || assessment.stress === 'moderately_stressed') {
    riskLevel = 'Moderate';
    if (contextAnalysis.detectedIssues.includes('academicStress')) {
      suggestions = ['Use Pomodoro: 25min work + 5min break', 'Review 1 concept deeply rather than surfacing', 'Plan study schedule 3 days ahead'];
    } else if (contextAnalysis.detectedIssues.includes('social')) {
      suggestions = ['Journal about the conflict tonight', 'Plan a low-key hangout with a supportive person', 'Practice what you\'d like to communicate'];
    } else {
      suggestions = ['Take a 20-min walk or movement break', 'Journal your thoughts for clarity', 'Connect with one person today'];
    }
  } else {
    riskLevel = 'Low';
    suggestions = ['Build on this momentum with one challenging task', 'Practice gratitude journaling', 'Support someone else—it amplifies your wellbeing'];
  }

  return {
    detectedMood: mood,
    moodScore,
    suggestions,
    riskLevel,
    detectedIssues: contextAnalysis.detectedIssues,
    emotionalState: moodScore >= 4 ? 'Positive and steady' : moodScore >= 3 ? 'Mixed but manageable' : 'Emotionally overloaded',
    summary: `Your emotional state appears ${mood}. ${suggestions[0]}.`
  };
};

// @POST /api/ai/analyze-mood
const analyzeMood = async (req, res) => {
  try {
    const { journalEntry, mood: selectedMood } = req.body;
    const user = req.user;

    // Check for crisis
    const crisisLevel = detectCrisisLevel(journalEntry || selectedMood || '');
    if (crisisLevel !== 'NONE') {
      const warning = getCrisisResponse(crisisLevel);
      return res.json({ 
        success: true, 
        analysis: {
          detectedMood: 'struggling',
          moodScore: 1,
          riskLevel: crisisLevel,
          isCrisis: true,
          summary: warning,
          suggestions: ['Contact professional support immediately', 'Call 988 or crisis line', 'Tell a trusted person']
        },
        crisisWarning: warning
      });
    }

    const genAI = getGenAI();
    let analysis;

    if (genAI && journalEntry && journalEntry.trim().length > 5) {
      try {
        const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });
        const assessment = user.assessment || {};
        
        const systemPrompt = `You are a compassionate mental health AI assistant specialized in student wellbeing. Your role is to provide empathetic support and practical strategies based on CBT and mindfulness principles.

Analyze this journal entry deeply for:
1. Emotional state and underlying emotions
2. Specific stressors or triggers
3. Current coping mechanisms
4. Personalized, actionable suggestions
5. Risk assessment

IMPORTANT - Safety Guidelines:
- If you detect suicidal ideation or self-harm, respond with crisis support information
- Be warm, non-judgmental, and validating
- Suggest professional help when appropriate
- Empower the student with concrete strategies`;

        const prompt = `${systemPrompt}

Student Profile:
- Name: ${user.name}
- Stress level: ${assessment.stress || 'unknown'}
- Exam situation: ${assessment.exams || 'unknown'}
- Current challenges: ${assessment.challenges || 'unknown'}

Journal Entry: "${journalEntry}"

Respond ONLY with valid JSON in this format:
{
  "detectedMood": "great|good|okay|sad|struggling",
  "moodScore": 1-5,
  "emotionalState": "brief description of emotional state",
  "primaryStressor": "identified main source of stress",
  "riskLevel": "Low|Moderate|High",
  "detectedIssues": ["issue1", "issue2"],
  "suggestions": [
    "specific, actionable suggestion 1",
    "specific, actionable suggestion 2", 
    "specific, actionable suggestion 3"
  ],
  "copingStrategies": ["strategy1", "strategy2"],
  "summary": "one warm, validating sentence with hope"
}`;

        const result = await model.generateContent(prompt);
        const text = result.response.text().trim();
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          analysis = JSON.parse(jsonMatch[0]);
        } else {
          throw new Error('No JSON in response');
        }
      } catch (aiErr) {
        console.warn('Gemini AI failed, using fallback:', aiErr.message);
        analysis = ruleBasedMoodAnalysis(journalEntry || selectedMood || 'okay', user);
      }
    } else {
      // Use rule-based or selected mood
      analysis = ruleBasedMoodAnalysis(journalEntry || selectedMood || 'okay', user);
      if (selectedMood) {
        const moodScoreMap = { great: 5, good: 4, okay: 3, sad: 2, sick: 2, struggling: 1 };
        analysis.detectedMood = selectedMood;
        analysis.moodScore = moodScoreMap[selectedMood] || 3;
      }
    }

    // Save mood entry to DB
    const moodEntry = await MoodEntry.create({
      user: user._id,
      mood: analysis.detectedMood || 'okay',
      moodScore: analysis.moodScore || 3,
      journalEntry: journalEntry || '',
      aiAnalysis: analysis,
      source: 'login-checkin',
      crisisLevel: crisisLevel
    });

    // Update user's current mood
    await User.findByIdAndUpdate(user._id, {
      'currentMood.mood': analysis.detectedMood,
      'currentMood.moodScore': analysis.moodScore,
      'currentMood.updatedAt': new Date(),
      'analytics.lastCheckinDate': new Date().toISOString().split('T')[0]
    });

    res.json({ 
      success: true, 
      analysis, 
      moodEntryId: moodEntry._id,
      crisisWarning: crisisLevel !== 'NONE' ? getCrisisResponse(crisisLevel) : null
    });
  } catch (err) {
    console.error('Mood analysis error:', err);
    res.status(500).json({ success: false, message: 'Error analyzing mood' });
  }
};

// @POST /api/ai/chat
const chat = async (req, res) => {
  try {
    const { message, sessionId, history } = req.body;
    const user = req.user;

    // Check for crisis in user message
    const crisisLevel = detectCrisisLevel(message);
    if (crisisLevel !== 'NONE') {
      const warning = getCrisisResponse(crisisLevel);
      await ChatLog.findOneAndUpdate(
        { user: user._id, sessionId },
        {
          $push: {
            messages: [
              { role: 'user', content: message, timestamp: new Date() },
              { role: 'assistant', content: warning, timestamp: new Date(), isCrisisResponse: true }
            ]
          }
        },
        { upsert: true, new: true }
      );
      return res.json({ success: true, response: warning, isCrisisResponse: true });
    }

    // Use LOCALLY TRAINED MODEL - No API calls needed!
    const response = AIModel.generateResponse(message, user?.name?.split(' ')[0] || 'there', user._id.toString());
    const detectedCategory = AIModel.predictCategory(message);
    
    // Save to chat log
    await ChatLog.findOneAndUpdate(
      { user: user._id, sessionId },
      {
        $push: {
          messages: [
            { role: 'user', content: message, timestamp: new Date() },
            { role: 'assistant', content: response, timestamp: new Date() }
          ]
        },
        sessionTopic: detectedCategory
      },
      { upsert: true, new: true }
    );

    res.json({ 
      success: true, 
      response,
      usingLocal: true,
      detectedCategory
    });
  } catch (err) {
    console.error('Chat error:', err);
    res.status(500).json({ success: false, message: 'Chat service error' });
  }
};

// @GET /api/ai/dashboard-plan
const getDashboardPlan = async (req, res) => {
  try {
    const user = req.user;
    
    const recentMoods = await MoodEntry.find({ user: user._id })
      .sort({ createdAt: -1 })
      .limit(7);

    const assessment = user.assessment || {};
    const currentMood = user.currentMood || {};

    const moodScores = recentMoods.map(m => m.moodScore);
    const avgMoodScore = moodScores.length
      ? moodScores.reduce((a, b) => a + b, 0) / moodScores.length
      : 3;

    // Analyze mood trajectory
    const moodDirection = moodScores.length >= 2 
      ? moodScores[0] > moodScores[moodScores.length - 1] ? 'declining' : 'improving' 
      : 'stable';

    const stressWeight = { not_stressed: 0, moderately_stressed: 1, very_stressed: 2 }[assessment.stress] || 1;
    const examWeight = { no_exams: 0, exams_soon: 1, exams_very_soon: 2 }[assessment.exams] || 0;
    const moodRisk = avgMoodScore >= 4.2 ? 0 : avgMoodScore >= 3.2 ? 1 : 2;
    const riskScore = stressWeight + examWeight + moodRisk;

    let riskLevel = 'Low';
    let priority = 'Maintain';
    if (riskScore >= 4) { riskLevel = 'High'; priority = 'Urgent Support'; }
    else if (riskScore >= 2) { riskLevel = 'Moderate'; priority = 'Active Support'; }

    let tips = [];
    let greeting = '';
    let videoRecommendations = [];
    let wellnessActions = [];

    if (riskLevel === 'High') {
      greeting = `You are not alone, ${user.name}. Today we focus on **calm, safety, and small wins**. 💙`;
      tips = [
        '🧘 Take a 5-minute breathing break before any big task',
        '📝 Use the panic support feature if thoughts feel uncontrollable',
        '✅ Limit your task list to 3 must-do items today',
        '🤝 Reach out to one person you trust today'
      ];
      wellnessActions = [
        { action: '4-7-8 Breathing', time: '2 min', impact: 'Immediate calm' },
        { action: 'Grounding (5 senses)', time: '3 min', impact: 'Ground yourself' },
        { action: 'Call/text a friend', time: '10 min', impact: 'Connection & support' }
      ];
      videoRecommendations = [
        { videoId: 'inpok4MKVLM', title: '5-Minute Meditation Anywhere', caption: 'Quick grounding for calm and breath control' },
        { videoId: '8VwufFen8QQ', title: 'Guided Breathing for Anxiety', caption: 'Structured breathing for high-stress moments' },
        { videoId: 'XfEQjuJmKAY', title: 'Panic Attack Relief', caption: 'Immediate techniques when anxiety peaks' }
      ];
    } else if (riskLevel === 'Moderate') {
      greeting = `You're handling pressure well, ${user.name}. Let's convert stress into a **practical action plan**. 💪`;
      tips = [
        '⏲️ Use a 25/5 Pomodoro cycle for your next study round',
        '🚶 Take a movement break every 90 minutes',
        '📱 Message a peer for accountability today',
        '🎯 Review 1 concept deeply rather than surface learning'
      ];
      wellnessActions = [
        { action: 'Pomodoro Study', time: '30 min', impact: 'Focused progress' },
        { action: 'Movement break', time: '10 min', impact: 'Reset & recharge' },
        { action: 'Peer study group', time: '1 hr', impact: 'Community + learning' }
      ];
      videoRecommendations = [
        { videoId: 'ukLnPbIffxE', title: 'Pomodoro Study Technique', caption: 'Focused study timer to reduce overwhelm' },
        { videoId: 'IlU-zDU6aQ0', title: 'Effective Exam Study Tips', caption: 'Improve retention and exam confidence' },
        { videoId: 'e9dZQvwVzHA', title: 'Managing Academic Stress', caption: 'Strategies for exam season' }
      ];
    } else {
      greeting = `You're in a great zone, ${user.name}! Keep this **momentum and consistency going**. 🌟`;
      tips = [
        '💪 Build momentum with one challenging task',
        '🙏 Practice gratitude journaling for emotional strength',
        '🎯 Review tomorrow\'s top priority tonight',
        '🤲 Help someone else—it amplifies your wellbeing'
      ];
      wellnessActions = [
        { action: 'Deep work session', time: '50 min', impact: 'Significant progress' },
        { action: 'Gratitude journal', time: '5 min', impact: 'Emotional resilience' },
        { action: 'Help a peer', time: '20 min', impact: 'Connection & meaning' }
      ];
      videoRecommendations = [
        { videoId: 'gKUL1VRSzlY', title: 'Daily Motivation & Productivity', caption: 'Action-focused guidance for study habits' },
        { videoId: 'FWTNMzK9vG4', title: 'How to Stop Procrastinating', caption: 'Productivity guidance for everyday success' },
        { videoId: 'y_f02Rto-cU', title: 'Habit Building for Success', caption: 'Create positive habits that stick' }
      ];
    }

    // Calculate streak
    const today = new Date().toISOString().split('T')[0];
    let streak = 0;
    const daySet = new Set(recentMoods.map(m => m.createdAt.toISOString().split('T')[0]));
    const cursor = new Date();
    while (daySet.has(cursor.toISOString().split('T')[0])) {
      streak++;
      cursor.setDate(cursor.getDate() - 1);
    }

    // Detect most common issues
    const allIssues = recentMoods
      .flatMap(m => m.aiAnalysis?.detectedIssues || []);
    const issueFrequency = {};
    allIssues.forEach(issue => {
      issueFrequency[issue] = (issueFrequency[issue] || 0) + 1;
    });
    const topIssues = Object.entries(issueFrequency)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([issue]) => issue);

    res.json({
      success: true,
      plan: {
        greeting,
        tips,
        wellnessActions,
        videoRecommendations,
        analysis: {
          riskLevel,
          riskScore,
          priority,
          avgMoodScore: Math.round(avgMoodScore * 10) / 10,
          moodDirection,
          currentMood: currentMood.mood || 'okay',
          emotionalState: avgMoodScore >= 4.2 ? 'Positive and steady' : avgMoodScore >= 3.2 ? 'Mixed but manageable' : 'Emotionally overloaded',
          academicStress: assessment.exams === 'exams_very_soon' || assessment.stress === 'very_stressed' ? 'High' : assessment.exams === 'exams_soon' ? 'Moderate' : 'Low',
          topConcerns: topIssues,
          streak,
          behavior: avgMoodScore < 2.8 ? 'Needs Attention' : avgMoodScore > 4.1 ? 'Resilient' : 'Stable'
        },
        stressLabel: { not_stressed: 'Low Stress 😌', moderately_stressed: 'Medium Stress 😐', very_stressed: 'High Stress 😰' }[assessment.stress] || 'Not Set',
        examsLabel: { no_exams: 'No Exams 🎉', exams_soon: 'Exams Within 2 Weeks 📚', exams_very_soon: 'Exams This Week! 🎯' }[assessment.exams] || 'Not Set',
        checkInsBefore: streak - 1 > 0 ? `You've checked in ${streak} days in a row! 🔥` : 'Start your wellness journey today! 🌱'
      }
    });
  } catch (err) {
    console.error('Dashboard plan error:', err);
    res.status(500).json({ success: false, message: 'Error generating wellness plan' });
  }
};

// @POST /api/ai/panic-button
// Emergency panic button activation
const panicButtonActivation = async (req, res) => {
  try {
    const { userId, timestamp, userName } = req.body;
    const user = req.user;

    // Log panic button activation to database for admin review
    const panicLog = {
      user: user._id,
      activatedAt: new Date(),
      userName: user.name || userName,
      timestamp: new Date(timestamp),
      reason: 'User activated panic button'
    };

    // Create a critical mood entry marked as panic activation
    await MoodEntry.create({
      user: user._id,
      mood: 'crisis',
      moodScore: 0,
      journalEntry: 'PANIC BUTTON ACTIVATED - User is in immediate distress',
      source: 'panic-button',
      crisisLevel: 'IMMEDIATE',
      isPanicActivation: true,
      aiAnalysis: {
        detectedMood: 'crisis',
        moodScore: 0,
        riskLevel: 'IMMEDIATE',
        isCrisis: true,
        summary: 'Panic button activated. User requires immediate professional support.'
      }
    });

    // Create a chat log entry with crisis resources
    const crisisMessage = `
🚨 **PANIC BUTTON ACTIVATED** - Emergency Support Resources:

**IMMEDIATE HELP:**
- **Call 988** (US Suicide Prevention Lifeline) - Available 24/7
- **Text HOME to 741741** (Crisis Text Line)
- **Call 911** for life-threatening emergency

**International:**
- Find crisis centers: https://www.iasp.info/resources/Crisis_Centres/

**Important:** You are NOT alone. Trained professionals are ready to help you RIGHT NOW.
Please reach out to one of these resources or tell a trusted person how you're feeling immediately.

Your safety and wellbeing are the top priority. 💙
    `;

    await ChatLog.create({
      user: user._id,
      sessionId: `panic_${user._id}_${Date.now()}`,
      messages: [
        {
          role: 'system',
          content: crisisMessage,
          timestamp: new Date(),
          isCrisisResponse: true,
          isPanicActivation: true
        }
      ],
      sessionTopic: 'CRISIS_PANIC_BUTTON',
      isPanicSession: true
    });

    // Update user to mark recent activity/crisis state
    await User.findByIdAndUpdate(user._id, {
      'currentMood.mood': 'crisis',
      'currentMood.isCrisis': true,
      'currentMood.moodScore': 0,
      'currentMood.updatedAt': new Date(),
      'analytics.lastPanicActivation': new Date()
    });

    console.log(`🆘 PANIC BUTTON ACTIVATED by ${user.name} (${user._id}) at ${new Date().toISOString()}`);

    res.json({
      success: true,
      message: 'Emergency resources activated',
      crisisWarning: crisisMessage,
      resources: {
        suicide_lifeline: '988 (US)',
        crisis_text: 'Text HOME to 741741',
        emergency: '911',
        international: 'https://www.iasp.info/resources/Crisis_Centres/'
      }
    });
  } catch (err) {
    console.error('Panic button error:', err);
    // Still send helpful response even if logging fails
    res.json({
      success: true,
      message: 'Emergency resources activated',
      resources: {
        suicide_lifeline: '988 (US)',
        crisis_text: 'Text HOME to 741741',
        emergency: '911',
        international: 'https://www.iasp.info/resources/Crisis_Centres/'
      }
    });
  }
};

module.exports = { analyzeMood, chat, getDashboardPlan, panicButtonActivation };
