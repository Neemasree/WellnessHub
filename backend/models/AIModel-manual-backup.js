/**
 * LOCAL AI MODEL TRAINING
 * Mental Health Support Chatbot - Fully Self-Contained
 * No External APIs - Everything Runs Locally
 */

// Training Dataset for Mental Health Support
const trainingData = {
  // ACADEMIC STRESS
  academicStress: {
    patterns: [
      'exam', 'test', 'deadline', 'assignment', 'fail', 'grade', 'study', 'homework',
      'project due', 'submit', 'essay', 'presentation', 'final exam', 'midterm',
      'quiz', 'struggling with', 'cant understand', 'too hard', 'failing class',
      'grade pressure', 'gpa', 'marks', 'coursework', 'semester', 'academic pressure'
    ],
    responses: [
      'Academic pressure is real, but manageable. Let\'s break this down: 1) What\'s the actual deadline? 2) What\'s the first tiny step? 3) Can you do just that TODAY? Progress > Perfection. 📚',
      'Exams test knowledge, not your worth as a person. Here\'s what helps: Pomodoro (25 min focus + 5 min break), study ONE concept deeply, take real breaks. Which feels doable?',
      'You\'re stronger than this challenge. What if you: 1) Focus on 3 topics instead of everything, 2) Get a study buddy for accountability, 3) See your professor for help? Which helps?',
      'Study overload? Let\'s prioritize: What\'s due FIRST? Focus there. Other assignments can wait. Your brain needs rest too. Want to plan a study schedule together?',
      'Remember: Grades don\'t define you. Effort does. Every student struggles. You reaching out for help is actually the SMART move. What subject stresses you most?'
    ],
    keywords: ['academic', 'study', 'exam', 'grade', 'deadline', 'fail', 'pressure']
  },

  // ANXIETY
  anxiety: {
    patterns: [
      'anxious', 'anxiety', 'nervous', 'panic', 'worried', 'scared', 'afraid', 'fear',
      'racing thoughts', 'cant breathe', 'heart racing', 'shaking', 'trembling',
      'panic attack', 'nervous breakdown', 'freaking out', 'stressed out',
      'overwhelmed', 'can\'t calm down', 'on edge', 'wound up', 'tense'
    ],
    responses: [
      'Anxiety feels real but it\'s temporary. Try this NOW: 4-7-8 breathing (inhale 4 sec, hold 7, exhale 8). Do this 4 times. Your nervous system will settle. 🫂',
      'Let\'s ground you with 5 senses: Name 5 things you SEE, 4 you FEEL, 3 you HEAR, 2 you SMELL, 1 you TASTE. This calms your brain immediately. Try it!',
      'Anxiety is your mind trying to protect you (overprotecting). You\'re actually SAFE right now. Move your body: walk 5 minutes. Movement shifts anxiety. Come back after?',
      'Cold water on your face works fast: splash cold water or hold ice cubes. It triggers your calming response. Then slow breathing. You\'ve got this. 💙',
      'Anxiety lies. It says "bad things will happen" but that\'s just fear talking. Right NOW in this moment, you\'re safe. Can you name 3 things you\'re grateful for?'
    ],
    keywords: ['anxious', 'panic', 'nervous', 'afraid', 'scared', 'panic attack']
  },

  // OVERWHELM
  overwhelm: {
    patterns: [
      'overwhelmed', 'too much', 'cant handle', 'drowning', 'burnt out', 'exhausted',
      'everything is too hard', 'give up', 'cant do this', 'too many things',
      'scattered', 'chaotic', 'everything at once', 'overload', 'swamped',
      'break down', 'losing it', 'falling apart', 'breakdown'
    ],
    responses: [
      'When everything feels like too much, DO ONE THING. Just one. Forget the rest for now. What\'s the ONE thing that would make today slightly better? Let\'s focus ONLY there. 🎯',
      'Overwhelm means you care deeply (that\'s beautiful), but you can\'t do everything at once. Rule: Pick 3 must-do things. Everything else is bonus. What are your 3?',
      'Let\'s use the Priority Matrix: What\'s URGENT + IMPORTANT (do first)? What\'s NOT urgent but important (schedule later)? Start with urgent only. What\'s first?',
      'You\'re trying to fix everything at once. But you\'re human, not superhuman. What if you pick 1 area to focus on THIS WEEK? Other things can wait. Which one?',
      'Burnout is a sign you need REST, not more work. When was the last time you took a real break? What would actual rest look like for you? Let\'s make space for that. 💚'
    ],
    keywords: ['overwhelmed', 'too much', 'exhausted', 'burnt out', 'drowning']
  },

  // DEPRESSION/SADNESS
  depression: {
    patterns: [
      'sad', 'depressed', 'depression', 'hopeless', 'worthless', 'no point',
      'empty', 'numb', 'nothing matters', 'cant enjoy', 'lost interest',
      'tired all the time', 'no energy', 'dont care', 'whats the point',
      'dark thoughts', 'suicidal', 'want to die', 'end it', 'cant go on'
    ],
    responses: [
      'What you\'re feeling matters, and you matter. Depression lies and says you don\'t, but that\'s the illness talking. Have you talked to a counselor? They can help more than I can. 💙',
      'When everything feels pointless, that\'s depression talking, not reality. Please reach out: Call 988 (Suicide Prevention) or text HOME to 741741. You deserve real support.',
      'You\'re stronger than depression, but you don\'t have to fight alone. One small step: Text one person "I\'m struggling." That\'s enough. Will you try? 🫂',
      'Hopelessness is temporary, even though it feels permanent. Professional help (counselor, therapist) changes everything. Your university has free counseling. Can you book an appointment?',
      'Your life has value. Depression clouds that truth. If you\'re thinking of harming yourself, PLEASE call 988 or go to emergency. You deserve to feel better. Can you reach out to someone?'
    ],
    keywords: ['depressed', 'sad', 'hopeless', 'suicidal', 'worthless', 'numb']
  },

  // ISOLATION/LONELINESS
  isolation: {
    patterns: [
      'alone', 'lonely', 'isolated', 'no one', 'disconnected', 'no friends',
      'everyone left me', 'nobody cares', 'left out', 'excluded', 'belong nowhere',
      'social anxiety', 'cant talk to people', 'awkward', 'misfit', 'outcast'
    ],
    responses: [
      'Reaching out took courage - I\'m glad you\'re talking. Loneliness signals you need CONNECTION. Small step: One text "Hey, missing you" to a friend. Can you try right now? 💙',
      'Many students feel alone but don\'t say it. By speaking up, you\'re already winning. What\'s ONE way you could connect today? Study group, club, call a friend?',
      'Isolation feels permanent but it\'s not. Here\'s the antidote: Join something (club, study group, online community). Even one new connection shifts everything. What interests you?',
      'You deserve belonging, and you\'re worthy of friendship. Start small: Attend one event, one class discussion, one group project. Belonging builds one connection at a time.',
      'Loneliness is painful but fixable. Can you reach out to one person today? Even small: "Thinking of you" text. Human connection heals. Will you try? 🤝'
    ],
    keywords: ['lonely', 'alone', 'isolated', 'no friends', 'disconnected']
  },

  // MOTIVATION/LACK OF CONFIDENCE
  motivation: {
    patterns: [
      'no motivation', 'procrastinating', 'lazy', 'cant focus', 'lack motivation',
      'no confidence', 'im terrible', 'im stupid', 'im not good enough',
      'self doubt', 'imposter', 'failure', 'cant do it', 'dont believe in myself'
    ],
    responses: [
      'Motivation comes AFTER starting, not before. Small action: Commit to 5 minutes. Just 5. You\'ll build momentum. What\'s one tiny thing you can do right now?',
      'Self-doubt is normal. Every successful person feels it. But they move forward anyway. What if you tried despite the doubt? Progress over perfection. 💪',
      'You\'re not lazy or stupid - your brain is protecting you from risk. But playing small doesn\'t serve you. What\'s one SMALL win you could have today?',
      'Imposter syndrome affects 70% of people. It\'s a sign you\'re growing, not failing. You\'re learning, improving, becoming. That\'s not impostor-level, that\'s growth. Keep going!',
      'Start with what you CAN do, not what you can\'t. One success builds confidence for the next. What\'s something you\'re actually good at? Start there. 🌟'
    ],
    keywords: ['motivation', 'confidence', 'procrastinate', 'lazy', 'doubt']
  },

  // RELATIONSHIPS/SOCIAL
  relationships: {
    patterns: [
      'friend', 'relationship', 'breakup', 'fight', 'conflict', 'betrayed',
      'drama', 'rejected', 'hurt', 'jealousy', 'toxic', 'abusive',
      'roommate', 'family', 'parent', 'sibling', 'romantic'
    ],
    responses: [
      'Relationship pain is real and valid. Here\'s what helps: 1) Talk to a trusted friend, 2) Take space if needed, 3) Journal about it. What feels most doable? 💙',
      'Conflicts happen in healthy relationships. The key is communication. What if you told them exactly how you feel (without blame)? Can you try that conversation?',
      'If someone\'s making you feel bad consistently, that\'s a red flag. You deserve people who lift you up. What would healthy support look like for you?',
      'Heartbreak is one of the hardest pains. It\'s okay to grieve. Time + self-care + connection with others helps. What brings you comfort during tough times?',
      'Toxic relationships drain you. You deserve people who add energy, not subtract it. What relationships bring you JOY? Focus there. 🌟'
    ],
    keywords: ['friend', 'relationship', 'breakup', 'conflict', 'love']
  },

  // GENERAL SUPPORT
  support: {
    patterns: [
      'help', 'support', 'struggling', 'need help', 'stuck', 'not sure what to do',
      'advice', 'guidance', 'what should i do', 'im lost', 'confused'
    ],
    responses: [
      'Asking for help is STRENGTH, not weakness. I\'m here. Tell me what\'s happening. What\'s the biggest challenge right now? 🫂',
      'You don\'t have to figure this out alone. That\'s what I\'m here for. What\'s weighing on you most? Let\'s break it down together.',
      'Getting stuck is normal and fixable. Here\'s what works: 1) Name the problem clearly, 2) List 3 possible solutions, 3) Try the easiest first. What\'s the problem?',
      'Your university has resources: counseling (free!), tutoring, health center, peer support. Have you used any of these? I can help you find what you need.',
      'You\'re taking the right step by reaching out. That takes courage. What do you need most right now - someone to listen, advice, or just support? 💙'
    ],
    keywords: ['help', 'support', 'stuck', 'struggling', 'stuck', 'advice']
  },

  // POSITIVITY/CELEBRATION
  positivity: {
    patterns: [
      'good', 'great', 'happy', 'excited', 'amazing', 'wonderful', 'proud',
      'accomplished', 'success', 'win', 'did it', 'passed', 'got an a',
      'feeling better', 'thanks', 'gratitude', 'grateful'
    ],
    responses: [
      'That\'s AMAZING, {name}! You\'re doing it. How are you celebrating? You deserve to acknowledge this win. 🎉',
      'I\'m so proud of you! You showed up, did the work, and succeeded. That\'s the definition of strength. Keep this momentum! 🌟',
      'This is wonderful! You\'re building confidence with every win. What did you do that made this happen? Repeat THAT. You\'ve got your formula now! 💪',
      'Gratitude is powerful medicine. The fact that you\'re noticing good things means your mind is shifting. Keep finding these moments. They matter. 💙',
      'You\'re glowing! Whatever you\'re doing, KEEP DOING IT. Progress is built on these wins. You\'re stronger than you think. 🌈'
    ],
    keywords: ['good', 'great', 'happy', 'grateful', 'grateful', 'win']
  },

  // GREETINGS
  greetings: {
    patterns: [
      'hi', 'hello', 'hey', 'whats up', 'sup', 'howdy', 'hiya', 'yo', 'bro', 'sis',
      'hey there', 'hello there', 'hii', 'heyyy', 'heyy'
    ],
    responses: [
      'Hey {name}! Great to see you. What\'s on your mind today? 👋',
      'Hi {name}! How are you really doing? What brought you here? 💙',
      '{name}! Good to connect. Tell me - what\'s going on? 🫂',
      'Hello {name}! I\'m all ears. What can I help with? 💜',
      'Yo {name}! 👋 What can I support you with today?',
      'Hey {name}! Ready to chat? What\'s up? 😊'
    ],
    keywords: ['hi', 'hello', 'hey', 'bro', 'yo']
  },

  // CASUAL/UNRECOGNIZED
  casual: {
    patterns: [
      'bro', 'hwy', 'hww', 'hey bro', 'yo', 'sis', 'lol', 'haha',
      'ok', 'okay', 'sure', 'whatever', 'dunno', 'idk', 'nah',
      'what', 'why', 'how', 'when', 'where', 'who',
      'random', 'test', 'hi hi', 'hey hey'
    ],
    responses: [
      'Hey there! 👋 I\'m here to listen and support you. What\'s really going on? Tell me more.',
      'I hear you! So... what\'s on your mind? Anything I can help with? 💙',
      'You got my attention! What\'s the deal? Let\'s talk. 😊',
      'Alright! I\'m all ears. What can I help you with today? 🎯',
      'Hey! I sense you\'re testing me. 😄 But seriously - how ARE you doing? What brought you here?',
      'I\'m here for you! Whether you need to vent, get advice, or just chat - I\'m listening. What\'s up?'
    ],
    keywords: ['bro', 'hey', 'test', 'hwy', 'okay']
  },

  // NON-CONSTRUCTIVE/PROFANITY
  profanity: {
    patterns: [
      'fuck', 'shit', 'damn', 'hell', 'crap', 'ass', 'bitch', 'dammit',
      'poda', 'podu', 'dei', 'da', 'enna', 'nee', 'fuck off', 'fuck you',
      'go away', 'leave me', 'bug off', 'get out'
    ],
    responses: [
      'Whoa! I get that you\'re frustrated. 😅 That\'s actually important data - what\'s really bothering you? Let\'s talk about it.',
      'Ha! Raw emotion there. I respect that. But let\'s redirect that energy - what\'s ACTUALLY frustrating you right now?',
      'Okay okay, I hear the intensity! 💪 Something\'s clearly bugging you. Want to vent about WHAT\'s actually wrong? I\'m listening.',
      'Direct! I like it. 😄 But real talk - what\'s making you feel this way? Let\'s fix the actual problem.',
      'I can hear the frustration from here! Instead of venting at me, let\'s use that energy productively. What CAN I help with?',
      'Alright, sounds like you\'re in a mood! 😊 That\'s okay. What would actually help you right now? Let\'s talk real.'
    ],
    keywords: ['fuck', 'shit', 'poda', 'hell', 'damn']
  }
};

/**
 * AI Model Class
 * Trained on mental health support patterns
 */
class MentalHealthAIModel {
  constructor() {
    this.categories = Object.keys(trainingData);
    this.model = this.trainModel();
    this.responseHistory = {}; // Track last response per user to avoid repetition
  }

  trainModel() {
    console.log('🤖 Training AI Model...');
    const model = {};
    
    for (const [category, data] of Object.entries(trainingData)) {
      model[category] = {
        patterns: data.patterns,
        keywords: data.keywords,
        responses: data.responses
      };
    }
    
    console.log(`✅ Model Trained on ${this.categories.length} categories`);
    return model;
  }

  /**
   * Predict category from user input - checks profanity first
   */
  predictCategory(userMessage) {
    const msg = userMessage.toLowerCase();
    let bestMatch = { category: 'support', score: 0 };

    // Check profanity FIRST with higher priority
    const profanityData = this.model['profanity'];
    if (profanityData) {
      for (const keyword of profanityData.keywords) {
        if (msg.includes(keyword)) {
          return 'profanity'; // Return immediately if profanity detected
        }
      }
      for (const pattern of profanityData.patterns) {
        if (msg.includes(pattern)) {
          return 'profanity';
        }
      }
    }

    // Then check other categories normally
    for (const [category, data] of Object.entries(this.model)) {
      if (category === 'profanity') continue; // Already checked
      
      let score = 0;

      // Check for keyword matches (higher weight)
      for (const keyword of data.keywords) {
        if (msg.includes(keyword)) {
          score += 3;
        }
      }

      // Check for pattern matches
      for (const pattern of data.patterns) {
        if (msg.includes(pattern)) {
          score += 1;
        }
      }

      if (score > bestMatch.score) {
        bestMatch = { category, score };
      }
    }

    return bestMatch.category;
  }

  /**
   * Generate response based on category with repetition avoidance
   */
  generateResponse(userMessage, userName = 'there', userId = 'default') {
    const category = this.predictCategory(userMessage);
    const responses = this.model[category].responses;
    
    // Get last response for this user
    if (!this.responseHistory[userId]) {
      this.responseHistory[userId] = { lastIndex: -1, category: '' };
    }

    let nextIndex;
    const history = this.responseHistory[userId];

    // If same category, pick a different response
    if (history.category === category) {
      // Pick a different response
      let attempts = 0;
      do {
        nextIndex = Math.floor(Math.random() * responses.length);
        attempts++;
      } while (nextIndex === history.lastIndex && attempts < 10 && responses.length > 1);
    } else {
      // Different category, can pick any response
      nextIndex = Math.floor(Math.random() * responses.length);
    }

    // Update history
    this.responseHistory[userId] = { lastIndex: nextIndex, category };
    const selectedResponse = responses[nextIndex];
    
    // Replace {name} placeholder
    return selectedResponse.replace('{name}', userName);
  }

  /**
   * Get category confidence
   */
  getConfidence(userMessage) {
    const msg = userMessage.toLowerCase();
    const scores = {};

    for (const [category, data] of Object.entries(this.model)) {
      let score = 0;
      for (const keyword of data.keywords) {
        if (msg.includes(keyword)) score += 3;
      }
      for (const pattern of data.patterns) {
        if (msg.includes(pattern)) score += 1;
      }
      scores[category] = score;
    }

    return scores;
  }

  /**
   * Get model info
   */
  getModelInfo() {
    return {
      type: 'Mental Health Support AI',
      training: 'Manual Rule-Based Classification',
      categories: this.categories.length,
      totalPatterns: Object.values(trainingData).reduce((sum, cat) => sum + cat.patterns.length, 0),
      totalResponses: Object.values(trainingData).reduce((sum, cat) => sum + cat.responses.length, 0),
      api: 'None - Fully Local',
      status: 'Ready for Production ✅'
    };
  }
}

module.exports = new MentalHealthAIModel();
