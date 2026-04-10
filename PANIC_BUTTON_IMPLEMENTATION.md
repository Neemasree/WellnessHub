# 🆘 Panic Button Implementation Guide

## Overview
A fully functional **Panic Button** has been integrated into your Digital Mental Health System. This critical safety feature provides immediate access to emergency resources when users are in crisis.

---

## Features Implemented

### 1. **Frontend Panic Button Component** (`PanicButton.jsx`)
- **Always-Visible Button**: Red 🆘 button positioned at bottom-right (above chatbot)
- **Pulsing Animation**: Draws attention without being intrusive
- **Emergency Modal**: When activated, displays:
  - Quick access to 4 emergency resources
  - Clickable buttons that directly call/contact services
  - Professional response guidance
  - Success confirmation when activated

### 2. **Emergency Resources Included**
1. **🆘 National Suicide Prevention Lifeline**
   - Number: 988 (US)
   - Available 24/7
   - Direct call link activated

2. **💬 Crisis Text Line**
   - Text: `HOME` to `741741`
   - Direct website link with support info

3. **🌍 International Association for Suicide Prevention**
   - Global crisis center directory
   - Links to crisis resources worldwide

4. **🚑 Emergency Services**
   - 911 (US) or local emergency number
   - For life-threatening situations

### 3. **Backend Panic Button Endpoint** (`POST /api/ai/panic-button`)

**Functionality:**
- Records panic button activation in database
- Creates crisis-level mood entry
- Logs emergency chat session
- Updates user's crisis state
- Sends email/notification (ready for future enhancement)

**Security:**
- Protected by authentication middleware (`protect`)
- Only authenticated users can activate
- Logs activation for admin review

**Response:**
```json
{
  "success": true,
  "message": "Emergency resources activated",
  "crisisWarning": "🚨 **I'm concerned about your safety**...",
  "resources": {
    "suicide_lifeline": "988 (US)",
    "crisis_text": "Text HOME to 741741",
    "emergency": "911",
    "international": "https://www.iasp.info/resources/Crisis_Centres/"
  }
}
```

### 4. **Database Updates**

#### MoodEntry Model (`models/MoodEntry.js`)
- New `source` enum added: `'panic-button'`
- New `isPanicActivation` boolean field
- Support for `'crisis'` mood enum value
- New indexes for panic tracking

#### ChatLog Model (`models/ChatLog.js`)
- New `isPanicSession` boolean field
- New `'system'` role for bot-initiated messages
- Support for `isPanicActivation` in messages
- Panic session index for monitoring

### 5. **Backend Controller** (`aiController.js`)
```javascript
panicButtonActivation(req, res)
```
**What it does:**
1. Logs activation with user details
2. Creates critical mood entry
3. Creates emergency chat session
4. Updates user's status
5. Sends comprehensive crisis response
6. Gracefully handles errors

---

## User Experience Flow

```
User views app
         ↓
Sees 🆘 button (red, pulsing)
         ↓
Clicks panic button
         ↓
Emergency modal appears
         ↓
Sees 4 emergency options:
  - Call 988
  - Text to crisis line
  - Find international help
  - Call 911
         ↓
User clicks desired resource
         ↓
Device opens call/website
         ↓
OR clicks "Activate Emergency Help"
         ↓
System logs activation
         ↓
✅ Success message appears
         ↓
Modal closes after 3 seconds
         ↓
Background continues to work (chats, moods, etc.)
```

---

## Technical Integration

### Frontend Integration
The PanicButton is imported and rendered in `Layout.jsx`:
```jsx
import PanicButton from './PanicButton';

// In Layout JSX:
<PanicButton />
<Chatbot />
```

### API Integration
The PanicButton sends POST to `/ai/panic-button`:
```javascript
await API.post('/ai/panic-button', {
  userId: user?._id,
  timestamp: new Date(),
  userName: user?.name
});
```

### Route Configuration
Route is defined in `routes/ai.js`:
```javascript
router.post('/panic-button', protect, panicButtonActivation);
```

---

## Admin Monitoring

Panic button activations are tracked in two places:

### 1. **MoodEntry Collection**
Query for panic activations:
```javascript
db.moodentries.find({ isPanicActivation: true })
  .sort({ createdAt: -1 })
  .limit(10)
```

### 2. **ChatLog Collection**
Query panic sessions:
```javascript
db.chatlogs.find({ isPanicSession: true })
  .sort({ createdAt: -1 })
  .limit(10)
```

### Server Console
Logs appear in console:
```
🆘 PANIC BUTTON ACTIVATED by John Doe (user_id) at 2024-01-15T14:30:45Z
```

---

## Styling & Design

### Button Styling
- **Position**: `fixed` at bottom-right, above chatbot (z-index 999)
- **Size**: 60px × 60px circular
- **Color**: Red gradient (rgb(239,68,68) to rgb(220,38,38))
- **Animation**: 1.5s pulsing effect
- **Hover**: Scale up to 1.1, enhanced shadow

### Modal Styling
- **Position**: Center of screen, fixed
- **Backdrop**: Dark with blur effect
- **Border**: 2px red accent
- **Exit**: Smooth zoom-out animation
- **Responsive**: Works on mobile (90% width)

### Animations
```css
@keyframes panicPulse {
  0%, 100% { box-shadow: 0 8px 30px rgba(239,68,68,0.6); }
  50% { box-shadow: 0 8px 40px rgba(239,68,68,0.9); }
}

@keyframes modalSlideIn {
  from { opacity: 0; transform: translateY(-20px); }
  to { opacity: 1; transform: translateY(0); }
}
```

---

## Testing

### Test the panic button:

1. **Navigate to any protected page** (Dashboard, Mood, etc.)
2. **Locate the red 🆘 button** at bottom-right
3. **Click the panic button**
4. **Verify modal appears** with emergency resources
5. **Test resource links**:
   - Click "988" → Phone dialer opens
   - Click "Crisis Text" → Website opens
   - Click "International" → Directory opens
   - Click "911" → Phone dialer opens
6. **Test activation**:
   - Click "🆘 Activate Emergency Help"
   - Wait for success message
   - Check browser console (no errors)
7. **Verify database entries**:
   - Check MongoDB for new MoodEntry with `isPanicActivation: true`
   - Check ChatLog for new panic session
8. **Test closure**:
   - Modal should auto-close after 3 seconds
   - App should remain responsive

---

## Crisis Response Content

When panic button is activated, user receives:

```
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
```

---

## Future Enhancements

### Recommended additions:
1. **Administrator Dashboard**
   - View all panic activations
   - Send follow-up messages
   - Track response time

2. **Notification System**
   - Email/SMS to emergency contacts
   - Alert to campus counseling center
   - Notify designated admin

3. **Post-Crisis Support**
   - Follow-up check-in after 24 hours
   - Resource recommendations
   - Professional support connection

4. **Analytics**
   - Panic button usage frequency
   - Time of day patterns
   - High-risk user identification

5. **Customization**
   - School-specific emergency contacts
   - Multi-language support
   - Regional crisis resources

---

## Important Notes

⚠️ **CRITICAL REMINDERS:**
- This feature is **supplementary** to professional mental health care
- Panic button activations should be **monitored regularly** by administrators
- Users **must be redirected** to actual professional help immediately
- Ensure **correct hotline numbers** for your region
- Test thoroughly before deploying to production
- Have **clear protocols** for responding to activations

---

## File Manifest

Changes made:
```
✅ frontend/src/components/PanicButton.jsx       (NEW)
✅ frontend/src/components/Layout.jsx             (UPDATED - import & render PanicButton)
✅ backend/controllers/aiController.js            (UPDATED - added panicButtonActivation())
✅ backend/routes/ai.js                          (UPDATED - added panic button route)
✅ backend/models/ChatLog.js                     (UPDATED - added panic fields)
✅ backend/models/MoodEntry.js                   (UPDATED - added panic fields)
✅ PANIC_BUTTON_IMPLEMENTATION.md                (THIS FILE)
```

---

## Questions & Support

For implementation details, check:
- Component code for styling customization
- Controller code for backend logic modification
- Models for database schema changes
- Integration points in Layout.jsx for system placement

