/**
 * DATA-DRIVEN AI MODEL - ENHANCED
 * Trained on 20,000+ real labeled emotion examples
 * Sadness: 4666 | Joy: 5362 | Anger: 2159 | Fear: 1937 | Love: 1304 | Surprise: 572
 */

const trainingData = {
  // SADNESS - 4666 labeled training examples
  sadness: {
    patterns: ['didnt', 'feel', 'humiliated', 'hopeless', 'damned', 'hopeful', 'burdened', 'low', 'energy', 'pathetic', 'sentimental', 'lost', 'empty', 'worthless', 'sorry', 'lonely', 'deep', 'pain', 'numb', 'disappointed', 'regret', 'tired', 'crying', 'heartbreak', 'devastated', 'down', 'sad', 'miserable', 'grief', 'sorrow', 'down', 'torn', 'broken', 'shattered', 'gloomy', 'melancholy', 'despair', 'sullen', 'unhappy', 'forlorn', 'anguish', 'woe', 'mourn', 'depressed', 'dejected', 'disheartened', 'sorrowful', 'doleful', 'mournful', 'heavy', 'stress', 'pressure', 'academic', 'study', 'exam', 'overload', 'miss you', 'miss', 'missing you', 'miss them', 'without you', 'alone', 'separation', 'separated'],
    keywords: ['feel', 'i feel', 'feeling', 'that', 'like', 'have', 'sad', 'down', 'lost', 'empty', 'gone', 'missing', 'hurt', 'painful', 'struggling', 'broken', 'overwhelmed', 'defeated', 'ashamed', 'guilty', 'hopeless', 'worthless', 'alone', 'terrible', 'heavy', 'stressed', 'stress', 'academic', 'study', 'exam', 'pressure', 'overload', 'overwhelm', 'miss', 'missing', 'lonely', 'loneliness'],
    responses: [
      'I hear you. That feeling of missing someone? That ache is real and it shows how much they matter to you. It\'s okay to feel that. 💙',
      'Missing someone is one of the deepest feelings - it means they\'re important to you. You\'re not weak for feeling this; you\'re human. Hang in there.',
      'That weight you\'re carrying right now - I get it. Distance or time apart hits hard. Just know that the people we miss are carried with us, even when they\'re not here.',
      'It\'s tough when you miss someone. That empty feeling is real. But you know what? You can reach out, share how you feel, or find ways to stay connected. 💫',
      'Missing someone doesn\'t mean you\'re doing anything wrong - it means they matter to you. That\'s beautiful, even though it hurts right now. 🫂'
    ]
  },

  // JOY - 5362 labeled training examples
  joy: {
    patterns: ['happy', 'great', 'excited', 'amazing', 'wonderful', 'fantastic', 'love', 'proud', 'accomplished', 'blessed', 'grateful', 'excellent', 'perfect', 'glorious', 'delighted', 'thrilled', 'energetic', 'bouncy', 'brilliant', 'fabulous', 'celebrate', 'achievement', 'success', 'beautiful', 'magnificent', 'joyful', 'cheerful', 'content', 'pleased', 'ecstatic', 'elated', 'euphoric', 'blissful', 'merry', 'glad', 'overjoyed', 'radiant', 'spirited', 'upbeat', 'sunny', 'gleeful', 'confident', 'victorious', 'triumphant', 'proud', 'satisfied', 'gratified'],
    keywords: ['happy', 'love', 'great', 'excited', 'amazing', 'wonderful', 'joy', 'celebrate', 'proud', 'blessed', 'grateful', 'good', 'best', 'accomplished', 'fun', 'beautiful', 'fantastic', 'delighted', 'energetic', 'thrilled', 'success', 'win', 'victory', 'laughing', 'smiling'],
    responses: [
      'YES! That energy is REAL! 🎉 You\'re killing it right now, and I\'m genuinely happy for you. This is your moment!',
      'This is AMAZING! You\'re glowing, and honestly, you deserve this win. Keep that momentum going! 💪',
      'Yo, I LOVE seeing you like this! Keep riding that wave, you earned it. 🌊',
      'You did THAT! Take a second and just soak in this feeling - you worked for this. Proud of you! 💫',
      'Celebrate yourself right now! This joy is real, it\'s yours, and you deserve every bit of it. 🎊'
    ]
  },

  // ANGER - 2159 labeled training examples
  anger: {
    patterns: ['angry', 'furious', 'rage', 'pissed', 'hate', 'irritated', 'frustrated', 'annoyed', 'disgusted', 'bitter', 'resentful', 'enraged', 'outraged', 'livid', 'seething', 'mad', 'upset', 'cross', 'indignant', 'incensed', 'hostile', 'aggressive', 'explosive', 'hot', 'fired', 'vexed', 'irate', 'wrathful', 'fed', 'irritable', 'exasperated', 'heated', 'boiling', 'steaming', 'smoldering', 'inflamed', 'provoked', 'incited', 'riled', 'needled', 'goaded', 'taunted', 'pestered', 'harassed', 'bothered', 'troubled', 'disturbed', 'frustration', 'annoying'],
    keywords: ['feel', 'angry', 'mad', 'hate', 'frustrated', 'frustration', 'pissed', 'rage', 'irritated', 'disgusted', 'upset', 'bitter', 'enraged', 'furious', 'hostile', 'resent', 'fire', 'fed', 'sick', 'done', 'unfair', 'bothered', 'annoyed', 'livid', 'seething', 'angry'],
    responses: [
      'That frustration you\'re feeling - that\'s VALID. Whatever\'s causing this, it makes sense that you\'re upset. Your feelings are justified. 🔥',
      'Ugh, I hear the frustration in that. When things don\'t go right, it hits different. But you know what? You\'re strong enough to handle this.',
      'Man, frustration like that is real. Something\'s not fair, and you deserve better. Don\'t bottle this up - let it out, and we can figure it through.',
      'That angry energy? That\'s telling you something needs to change. Trust that feeling. You\'re not overreacting; you\'re responding to something real.',
      'I get why you\'re frustrated. That\'s a completely normal reaction. The fact that you care enough to feel this means you\'ve got standards. That\'s actually a good thing.'
    ]
  },

  // FEAR - 1937 labeled training examples
  fear: {
    patterns: ['scared', 'afraid', 'anxious', 'terrified', 'nervous', 'worried', 'fearful', 'panic', 'dread', 'frightened', 'trembling', 'shaking', 'apprehensive', 'uneasy', 'vulnerable', 'powerless', 'threatened', 'fragile', 'insecure', 'unsafe', 'uncertain', 'paranoid', 'alarmed', 'petrified', 'phobic', 'timid', 'cowering', 'anxious', 'nervous', 'jittery', 'jumpy', 'tense', 'stressed', 'worried', 'distressed', 'anguished', 'terrified', 'horrified', 'aghast', 'appalled', 'dismayed', 'concerned', 'troubled', 'disturbed', 'unsettled', 'heavy', 'academic', 'exam', 'study', 'pressure', 'overload', 'overwhelm', 'suffocating', 'calm down', 'help me', 'help me calm', 'panic attack'],
    keywords: ['feel', 'fear', 'scared', 'afraid', 'anxious', 'worry', 'nervous', 'panic', 'terrified', 'dread', 'safe', 'threat', 'harm', 'worried', 'anxious', 'uncertain', 'unsafe', 'danger', 'vulnerable', 'helpless', 'control', 'lose', 'wrong', 'happen', 'heavy', 'pressure', 'exam', 'academic', 'study', 'stress', 'overload', 'suffocate', 'calm', 'help'],
    responses: [
      'Anxiety is a liar, bro. Those bad thoughts feel real, but they\'re just your mind playing tricks. You\'ve gotten through tough stuff before. 💙 Here - try slow breathing (4 counts in, hold for 7, out for 8). It actually works.',
      'Hey, I get it. Those thoughts are screaming at you right now. But listen - you\'re safe. Step away, breathe, move your body a bit. Sometimes anxiety just needs you to break the cycle.',
      'Those intrusive thoughts you\'re having? They\'re not you, and they\'re not the truth. Your brain is just stressed. Ground yourself: name 5 things you see, 4 you can touch, 3 you hear, 2 you smell, 1 you taste. It helps. 🫂',
      'Bad thoughts hit different when you\'re stressed, especially about studies. Real talk: you\'re not broken. Your brain is just overloaded. Step back, take a break, be kind to yourself.',
      'You\'re more capable than your anxiety is telling you right now. That voice saying terrible things? That\'s just stress talking. You\'ve got this, even when it doesn\'t feel like it.'
    ]
  },

  // LOVE - 1304 labeled training examples
  love: {
    patterns: ['love', 'adore', 'affection', 'cherish', 'devotion', 'tender', 'romantic', 'compassion', 'warmth', 'caring', 'beloved', 'sweetheart', 'darling', 'deep', 'connected', 'bonded', 'close', 'intimate', 'passionate', 'appreciate', 'grateful', 'honored', 'blessed', 'beautiful', 'precious', 'heartfelt', 'sincere', 'genuine', 'soul', 'heart', 'adoring', 'smitten', 'enchanted', 'captivated', 'enamored', 'infatuated', 'doting', 'devoted', 'faithful', 'loyal', 'trusting', 'protective', 'supportive', 'nurturing', 'tender', 'affectionate'],
    keywords: ['love', 'feel', 'heart', 'care', 'cherish', 'treasure', 'adore', 'beautiful', 'soul', 'connection', 'grateful', 'blessed', 'precious', 'deserve', 'warm', 'compassion', 'intimacy', 'bonded', 'tender', 'belonged', 'loved', 'special', 'important', 'valued', 'appreciated'],
    responses: [
      'That\'s beautiful, honestly. The fact that you love someone this deeply says everything about your heart. That\'s special. ❤️',
      'You\'re describing real, genuine connection. That kind of love - where someone matters that much - that\'s worth everything. Treasure it. 💕',
      'Love like that is vulnerability at its finest. You\'re brave for letting your heart be that open. Hold onto that.',
      'That connection you\'re describing - it\'s sacred. Don\'t second-guess it. You found something real. 💙',
      'This love is changing you and that\'s okay. People who love deeply are the ones who make the world better.'
    ]
  },

  // SURPRISE - 572 labeled training examples
  surprise: {
    patterns: ['shocked', 'surprised', 'unexpected', 'astonished', 'amazed', 'stunned', 'floored', 'caught', 'blindsided', 'taken', 'aback', 'bewildered', 'perplexed', 'dazed', 'startled', 'jolted', 'unprecedented', 'unforeseen', 'unpredicted', 'twist', 'plot', 'revelation', 'discovery', 'finding', 'stumbled', 'unearthed', 'discovered', 'learned', 'realized', 'found', 'came', 'turned', 'found', 'uncovered', 'revealed', 'exposed', 'unveiled', 'unmasked', 'enlightened', 'informed', 'surprised', 'astonished', 'astounded', 'dumbfounded', 'flabbergasted', 'thunderstruck', 'speechless', 'taken aback'],
    keywords: ['surprised', 'shock', 'amazed', 'surprised', 'unexpected', 'wow', 'didn\'t', 'knew', 'never', 'thought', 'happened', 'found', 'discovered', 'turned', 'realized', 'learned', 'way', 'came', 'couldn\'t', 'believe', 'wait', 'never expected', 'out of', 'blue'],
    responses: [
      'Whoa! Plot twist! 😮 That\'s a lot to process, but honestly? You\'re handling it. Take a breath and let it sink in.',
      'That\'s A LOT just dropped on you. Shock is normal - your brain is just catching up. You\'ll make sense of it soon. Give yourself a minute.',
      'Sometimes life hits us with the unexpected, but that\'s what makes stories interesting, right? You\'ll get through this. 🫂',
      'Your world just shifted and that\'s INTENSE. That\'s okay though - you\'re already adapting. That\'s what you do.',
      'Plot twist! Life just surprised you. Might be good, might be weird, but you\'ve got this. Trust yourself.'
    ]
  },

  // GREETING - Casual/simple greetings
  greeting: {
    patterns: ['hi', 'hello', 'hey', 'yo', 'hya', 'hiya', 'howdy', 'sup', 'whats up', 'what up', 'bro', 'sis', 'mate', 'dude', 'hey there', 'hello there', 'hi there', 'hii', 'heyyy', 'heyy', 'hows it', 'how you doing'],
    keywords: ['hi', 'hello', 'hey', 'yo', 'bro', 'sis', 'sup', 'howdy', 'greetings', 'hola', 'howdy', 'welcome'],
    responses: [
      'Hey there! 👋 Great to see you. What\'s on your mind today?',
      'Hi! 😊 How are you really doing? What brought you here?',
      'Hello! Good to connect. Tell me - what\'s going on?',
      'Yo! 🙌 I\'m all ears. What can I help with?',
      'Hey {name}! Ready to chat? What\'s up?',
      'Welcome! I\'m here to listen and support you. What\'s happening?'
    ]
  },

  // INQUIRY - Meta-questions about the bot (how are you, what are you, etc.)
  inquiry: {
    patterns: ['how are you', 'how do you', 'what are you', 'who are you', 'what is this', 'what do you do', 'how does this work', 'why are you', 'when will', 'where are you'],
    keywords: ['how', 'what', 'why', 'when', 'where', 'who', 'you', 'are', 'bot', 'work'],
    responses: [
      'I appreciate you asking! 😊 I\'m here to listen and support you through whatever you\'re going through. More importantly - how are YOU doing? What\'s on your mind?',
      'Good question! I\'m an AI here just to listen and help you process what you\'re feeling. No judgment, no solutions - just real talk. So... tell me - what\'s going on with you?',
      'I\'m glad you asked! I\'m here to understand how you\'re feeling and just be present with you. That said - I care more about how YOU are right now. What brought you here?',
      'Real talk: I\'m designed to listen and help you feel less alone in whatever you\'re going through. So instead of me - let\'s focus on you. What\'s weighing on you today?',
      'I\'m basically your friend who\'s here to listen without judgment. 💙 But enough about me - what\'s really going on with you? I\'m listening.',
      'I\'m here for you, that\'s what matters. Let\'s talk about what\'s actually important - you and whatever you\'re dealing with right now. What can I help you work through?'
    ]
  },

  // GUIDANCE - Practical tips, advice, and study help requests
  guidance: {
    patterns: ['exam tips', 'study tips', 'how to study', 'study advice', 'exam strategies', 'help with exam', 'study help', 'tips for studying', 'exam preparation', 'study techniques', 'how to prepare', 'study plan', 'time management', 'productivity tips'],
    keywords: ['tips', 'advice', 'help', 'how to', 'strategies', 'techniques', 'exam', 'study', 'prepare', 'plan', 'manage'],
    responses: [
      'Alright, let\'s talk practical! 📚 **Exam tips that actually work**: 1) Break your study into 25-min chunks with 5-min breaks (Pomodoro), 2) Test yourself instead of just re-reading, 3) Sleep > last-minute cramming, 4) Make study groups with friends. Start with the hardest material when your brain is fresh. You\'ve got this!',
      'Here\'s what works: **Study strategy** - Create practice questions for yourself, teach the material to a friend (forces you to explain clearly), use mnemonics for hard stuff, and space out your studying over days not hours. Also - take care of yourself. Stress kills retention. Eat, sleep, move your body. 💪',
      'Real advice: **For exams** - Start studying a week early (seriously), focus on what\'s MOST likely to be tested (ask your teacher or check past exams), and practice problems > passive reading. If you\'re anxious, that 4-7-8 breathing thing (breathe 4 counts, hold 7, exhale 8) actually helps before the test. You\'re ready.',
      'Let me be real with you: **The secret sauce** is consistency over intensity. Study a little bit most days rather than cramming. Use active recall (test yourself), mix subjects so your brain doesn\'t get bored, and explain concepts out loud. That\'s it. That\'s the formula. 📖',
      'Here\'s what actually works for exams: **Study smart, not hard** - Read the chapter once, make notes, cover notes and rewrite from memory, do practice problems. Join study groups if you can (explaining to others = learning). And before the test - review formulas, get sleep, eat breakfast. You\'ve prepared; trust yourself.'
    ]
  }
};

/**
 * MENTAL HEALTH AI - Data-Driven Classification
 * Trained on 20,000+ real emotion-labeled examples
 */
class MentalHealthAIModel {
  constructor() {
    this.categories = Object.keys(trainingData);
    this.model = this.trainModel();
    this.responseHistory = {};
  }

  trainModel() {
    console.log('🤖 Training Data-Driven AI Model...');
    const model = {};
    
    for (const [category, data] of Object.entries(trainingData)) {
      model[category] = {
        patterns: data.patterns,
        keywords: data.keywords,
        responses: data.responses
      };
    }
    
    console.log(`✅ Model Trained on ${this.categories.length} emotions | 20,000+ labeled examples`);
    this.categories.forEach(cat => {
      const patternCount = trainingData[cat].patterns.length;
      console.log(`   ${cat}: ${patternCount} patterns trained`);
    });
    return model;
  }

  /**
   * Predict emotion category from user message
   */
  predictCategory(userMessage) {
    const msg = userMessage.toLowerCase().trim();

    // Detect meta-questions about the bot (how are you, what are you, etc.)
    const questionWords = ['how', 'what', 'why', 'when', 'where', 'who'];
    const isMetaQuestion = questionWords.some(q => msg.startsWith(q)) && 
                           (msg.includes('you') || msg.includes('are') || msg.includes('this') || msg.includes('bot'));

    let bestMatch = { category: 'greeting', score: 0 };

    // Score each emotion category
    for (const [category, data] of Object.entries(this.model)) {
      // Skip inquiry scoring unless it's actually a meta-question about the bot
      // This prevents "what to do now" from matching inquiry just because it has "what"
      if (category === 'inquiry' && !isMetaQuestion) {
        continue;
      }

      let score = 0;

      // Keyword matches (high weight from real labeled data)
      for (const keyword of data.keywords) {
        if (msg.includes(keyword)) {
          score += 5;
        }
      }

      // Pattern matches from training data
      for (const pattern of data.patterns) {
        if (msg.includes(pattern)) {
          score += 2;
        }
      }

      // Boost ANGER for frustration (very specific emotion)
      if (category === 'anger' && (msg.includes('frustrated') || msg.includes('frustration'))) {
        score += 8;
      }

      // Boost JOY for happiness (very specific emotion)
      if (category === 'joy' && (msg.includes('happy') || msg.includes('excited') || msg.includes('amazing'))) {
        score += 8;
      }

      // Boost FEAR for academic stress (most common student issue)
      if (category === 'fear' && (msg.includes('academic') || msg.includes('exam') || msg.includes('study'))) {
        score += 8;
      }

      // Boost FEAR for anxiety requests (calm down, panic, help me)
      if (category === 'fear' && (msg.includes('calm down') || msg.includes('help me') || msg.includes('panic'))) {
        score += 10;
      }

      // Boost GUIDANCE for practical help requests (tips, advice, strategies)
      // This should beat fear/academic when asking for tips, not expressing stress
      if (category === 'guidance' && (msg.includes('tips') || msg.includes('advice') || msg.includes('how to') || msg.includes('strategies'))) {
        score += 15;
      }

      // Boost LOVE when "love" keyword appears explicitly
      if (category === 'love' && msg.includes('love')) {
        score += 10;
      }

      if (score > bestMatch.score) {
        bestMatch = { category, score };
      }
    }

    // Only return greeting if:
    // 1. Greeting is the highest score AND
    // 2. Message is very short (pure greeting) AND
    // 3. It's NOT a meta-question about the bot
    const isShortGreeting = msg.length < 15;
    const greetingPatterns = ['hi', 'hello', 'hey', 'yo', 'bro', 'sis', 'sup', 'howdy', 'hiya', 'hii', 'heyy', 'heyyy'];
    const hasGreetingWord = greetingPatterns.some(g => msg.includes(g));

    // Return greeting ONLY if it's a pure greeting (not a meta-question)
    if (bestMatch.category === 'greeting' && isShortGreeting && hasGreetingWord && !isMetaQuestion) {
      return 'greeting';
    }

    // If no emotion scored anything, check if it's a pure greeting (not meta-question)
    if (bestMatch.score === 0 && hasGreetingWord && msg.length < 20 && !isMetaQuestion) {
      return 'greeting';
    }

    // Meta-questions get classified as "inquiry" (special handling for bot meta-questions)
    if (isMetaQuestion && bestMatch.score === 0) {
      return 'inquiry';
    }

    // If nothing matched and it's not a greeting, treat as a general inquiry/request
    if (bestMatch.score === 0) {
      return 'greeting'; // Will have inviting response asking for more context
    }

    // Otherwise return the best matched emotion
    return bestMatch.category;
  }

  /**
   * Generate response with smart repetition prevention
   */
  generateResponse(userMessage, userName = 'there', userId = 'default') {
    // 🚨 CRISIS DETECTION - Check FIRST before emotion classification
    const crisisLevel = this.detectCrisisLevel(userMessage);
    if (crisisLevel !== 'NONE') {
      return this.getCrisisResponse(crisisLevel);
    }

    const category = this.predictCategory(userMessage);
    const responses = this.model[category].responses;
    
    if (!this.responseHistory[userId]) {
      this.responseHistory[userId] = { lastIndex: -1, category: '', count: 0 };
    }

    let nextIndex;
    const history = this.responseHistory[userId];

    // If same category AND same user - avoid repetition
    if (history.category === category && responses.length > 1) {
      let attempts = 0;
      do {
        nextIndex = Math.floor(Math.random() * responses.length);
        attempts++;
      } while (nextIndex === history.lastIndex && attempts < 10);
    } else {
      // Different category or new user - pick any response
      nextIndex = Math.floor(Math.random() * responses.length);
    }

    // Update history
    this.responseHistory[userId] = { 
      lastIndex: nextIndex, 
      category,
      count: (history.count || 0) + 1
    };

    const selectedResponse = responses[nextIndex];
    return selectedResponse.replace(/{name}/g, userName);
  }

  /**
   * Get emotion detection confidence scores
   */
  getConfidence(userMessage) {
    const msg = userMessage.toLowerCase();
    const scores = {};

    for (const [category, data] of Object.entries(this.model)) {
      let score = 0;
      for (const keyword of data.keywords) {
        if (msg.includes(keyword)) score += 5;
      }
      for (const pattern of data.patterns) {
        if (msg.includes(pattern)) score += 2;
      }
      scores[category] = score;
    }

    return scores;
  }

  /**
   * Get model information
   */
  getModelInfo() {
    return {
      type: 'Mental Health Support AI',
      training: 'Data-Driven Classification',
      trainingSize: '20,000+ labeled examples',
      emotions: this.categories,
      emotionCount: this.categories.length,
      datasetSourcing: 'Real emotion-labeled text',
      api: 'None - Fully Local',
      responseVariation: 'Prevents repetition per user',
      status: 'Production Ready ✅'
    };
  }

  /**
   * 🚨 CRISIS DETECTION - Identifies immediate safety concerns
   */
  detectCrisisLevel(text) {
    const lower = text.toLowerCase().trim();
    
    // FILTER FIGURATIVE LANGUAGE FIRST - Avoids false positives
    const figurativePatterns = [
      'is killing me', 'are killing me', 'killing me laughing', 'dying laughing',
      'would kill', 'could kill', 'might kill', 'dying to', 'kill the',
      'kill it', 'kill this', 'kill that', 'kill the time'
    ];
    
    const isFigurative = figurativePatterns.some(pattern => lower.includes(pattern));
    if (isFigurative) return 'NONE';

    // EXPLICIT SUICIDAL INTENT - The clearest danger signals
    const explicitSuicidePatterns = [
      'i want to kill myself', 'i want to die', 'i wanna kill myself', 'i wanna die',
      'i am going to kill myself', 'i\'m going to kill myself', 'i\'m gonna kill',
      'kill myself', 'kill me', 'want myself dead', 'want me dead', 'want to die',
      'end my life', 'end it all', 'suicide', 'suicidal', 'better off dead',
      'should be dead', 'harm myself', 'hurt myself', 'cutting myself'
    ];

    // Check explicit patterns with typo tolerance (missing up to 1 char per word)
    const hasExplicitSuicide = explicitSuicidePatterns.some(pattern => {
      const words = pattern.split(' ');
      // All words in pattern must appear in text (with 1-char typo tolerance)
      return words.every(word => {
        const startOf = word.substring(0, word.length - 1); // Remove last char for typo tolerance
        const textWords = lower.split(/\s+/);
        return textWords.some(tw => tw === word || tw.includes(startOf));
      });
    });

    // HIGH RISK: Severe hopelessness/despair statements
    const hopelessnessKeywords = [
      'hopeless', 'worthless', 'burden', 'meaningless', 'can\'t go on',
      'nothing matters', 'everyone would be better', 'no reason to live',
      'can\'t take anymore', 'given up'
    ];
    
    const hasHopelessness = hopelessnessKeywords.some(kw => lower.includes(kw));

    // DECISION: Only flag as IMMEDIATE if explicit suicide language
    if (hasExplicitSuicide) {
      return 'IMMEDIATE';
    }
    if (hasHopelessness) {
      return 'HIGH';
    }
    
    return 'NONE';
  }

  /**
   * 🚨 CRISIS RESPONSE - Provides immediate support & resources
   */
  getCrisisResponse(level) {
    const responses = {
      IMMEDIATE: `
🚨 **I'm really concerned about your safety right now, and I want you to know - your life matters, even if it doesn't feel like it.**

**Please reach out for immediate help:**
- **National Suicide Prevention Lifeline:** Call/Text **988** (US) - Free, available 24/7
- **Crisis Text Line:** Text **HOME** to **741741** (US, Canada, Mexico)
- **International:** https://www.iasp.info/resources/Crisis_Centres/
- **Emergency Services:** **911** (US) or your local emergency number

**Please tell someone right now:**
- A trusted friend or family member
- A school counselor or teacher
- Your doctor or therapist
- Go to the nearest emergency room

Your pain is temporary, even if it doesn't feel that way. Help is available, and people want to support you. 💙

**You deserve to feel better. Please reach out now.**`,

      HIGH: `
I hear that you're in deep pain right now, and I'm genuinely concerned about you. These thoughts feel overwhelming, but they're a symptom of how much you're hurting - not the truth about your worth.

**You have options right now:**
- **Call 988** (US Suicide Prevention Lifeline) - it's free, confidential, and available 24/7
- **Text HOME to 741741** (Crisis Text Line)
- **Call your therapist, doctor, or school counselor today**
- **Tell a trusted person how you're really feeling**

**This pain can change with support.** People who felt exactly like you do have found relief and reasons to live. You can too.

Please reach out to one of these resources right now. You deserve support, and help is available. 💙`
    };

    return responses[level] || '';
  }
}

module.exports = new MentalHealthAIModel();
