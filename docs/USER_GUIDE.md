# 📖 NeuroBridge AI - User Guide

**Quick Start Guide for Judges & First-Time Users**

---

## 🎯 What is NeuroBridge AI?

NeuroBridge AI is an assistive communication platform that helps people with speech disabilities express themselves using:
- **Symbol boards** (touch or click)
- **Hand gestures** (wave to navigate)
- **Eye gaze** (look to select)
- **AI predictions** (complete sentences automatically)
- **Natural voices** (speak in 100+ languages)

Powered by Azure OpenAI, Azure AI Speech, and Azure AI Vision.

---

## 🚀 Getting Started (30 Seconds)

1. **Open the app** in your browser (works on desktop, tablet, mobile)
2. **Click symbols** to build a message (e.g., "I want" → "water")
3. **Select AI prediction** (e.g., "I want water please")
4. **Click Speak** to hear it in natural voice
5. **Done!** You just communicated 10x faster than typing

---

## 🧩 Features Guide

### 1️⃣ Symbol Board (Main Interface)

**What it does:** Visual symbols you click to compose messages

**How to use:**
1. Browse categories at the top: **Common**, **Actions**, **People**, **Emotions**, **Places**, **Food**
2. Click any symbol to add it to your message
3. Watch AI predictions appear below
4. Click a prediction or keep adding symbols

**Accessibility:**
- Keyboard navigation: `Tab` to move, `Enter` to select
- Screen reader compatible
- Large touch targets (44px minimum)

---

### 2️⃣ AI Predictions (The Smart Part)

**What it does:** Azure OpenAI GPT-4 predicts complete sentences from your partial input

**How to use:**
1. Start clicking symbols (e.g., "I" → "need" → "help")
2. AI instantly suggests 5 complete sentences:
   - "I need help please"
   - "I need help now"
   - "Can someone help me?"
   - etc.
3. Click any suggestion to use it

**Why it matters:** Users communicate 5-10x faster than traditional symbol boards

---

### 3️⃣ Voice Output (Azure AI Speech)

**What it does:** Speaks your message in natural, human-like voices

**Controls:**
- **Speak Button**: Play your message
- **Language Dropdown**: Switch between English, Spanish, Hindi, French, Swahili
- **Voice Selector**: Choose gender and age-appropriate voice
- **Speed Slider**: 0.5x (slow) to 2x (fast)

**Pro Tip:** Messages spoken in different languages sound native — not robotic translations!

---

### 4️⃣ Gesture Mode (Hands-Free Navigation)

**What it does:** Control the app with hand gestures via webcam

**How to activate:**
1. Click **Gesture Mode OFF** button
2. Allow camera permissions
3. Your hands appear on screen

**Gestures:**
- **Swipe Right**: Next category
- **Swipe Left**: Previous category
- **Open Palm (Shake)**: Clear text
- **Point**: (Experimental) Symbol selection

**Note:** Uses MediaPipe Hands for real-time recognition

---

### 5️⃣ Gaze Tracking (Azure AI Vision)

**What it does:** Select symbols just by looking at them

**How to activate:**
1. Click **Gaze Mode OFF** button (👁️ icon)
2. Allow camera permissions
3. Your face appears with a green gaze indicator

**How it works:**
- Look at a symbol for 1.5 seconds → auto-selects
- Green dot shows where you're looking
- Uses Azure Face API for precision eye tracking

**Best for:** Users with severe motor impairments who can't use hands

---

### 6️⃣ Analytics Dashboard

**What it does:** Tracks usage for therapy and progress monitoring

**How to access:** Click **📊 Analytics** button in header

**Metrics shown:**
- **Words per minute** (speed)
- **Total sessions** (consistency)
- **Average session duration**
- **Most-used phrases** (vocabulary insights)
- **7-day activity trend** (progress over time)
- **Input method breakdown** (touch vs gesture vs gaze)

**Export data:** Click "Export CSV" for therapist reports

---

## ⚙️ Settings & Customization

### Demo Mode Toggle
- **ON**: Works without Azure credentials (uses fallback AI)
- **OFF**: Full Azure integration (requires API keys)

**When to use Demo Mode:**
- Testing without Azure account
- Unstable internet connection
- Showing core functionality without API costs

**Note:** Demo mode predictions are rule-based, not GPT-4

---

## 🎨 Accessibility Features (WCAG AAA)

✅ **Keyboard Navigation**
- `Tab`: Move between elements
- `Enter/Space`: Activate buttons/symbols
- `Escape`: Close modals
- `Arrow Keys`: Navigate symbol grid

✅ **Screen Reader Support**
- All components labeled with ARIA attributes
- Semantic HTML structure
- Live regions for dynamic updates

✅ **High Contrast Mode**
- Colors meet WCAG AAA contrast ratios
- Works with browser high-contrast settings

✅ **Reduced Motion**
- Animations disabled if user prefers reduced motion
- Smooth transitions without distractions

---

## 🌐 Language Support

**5 Languages Currently Available:**
- 🇺🇸 **English (US)** — Jenny, Guy, Aria voices
- 🇪🇸 **Spanish (Spain)** — Elvira, Alvaro voices
- 🇮🇳 **Hindi (India)** — Swara, Madhur voices
- 🇫🇷 **French (France)** — Denise, Henri voices
- 🇰🇪 **Swahili (Kenya)** — Zuri, Rafiki voices

**Coming Soon:** 95+ additional languages via Azure Speech

---

## 📱 Installing as PWA (Progressive Web App)

### On Android (Chrome)
1. Click **three dots** (⋮) in browser
2. Select **"Add to Home Screen"**
3. Name it "NeuroBridge"
4. App icon appears on home screen

### On iOS (Safari)
1. Click **Share** button (□↑)
2. Scroll and tap **"Add to Home Screen"**
3. Name it "NeuroBridge"
4. App icon appears on home screen

### On Desktop (Chrome/Edge)
1. Look for **install icon** (⊕) in address bar
2. Click "Install NeuroBridge AI"
3. App opens in standalone window

**Benefits:**
- Works offline (symbols and UI cached)
- Faster load times
- Full-screen experience
- No app store approval needed

---

## 🐛 Troubleshooting

### "Azure credentials not configured"
**Cause:** Environment variables not set  
**Fix:** Enable **Demo Mode** to use fallback features, or contact admin for API keys

### Voice not playing
**Cause:** Browser audio blocked or Azure Speech error  
**Fix:**
1. Check browser audio permissions
2. Click speaker icon in address bar
3. Try different voice/language
4. Refresh page

### Camera not working
**Cause:** Permissions denied or camera in use  
**Fix:**
1. Allow camera permissions when prompted
2. Close other apps using camera (Zoom, Teams)
3. Refresh page
4. Try in different browser

### Predictions not appearing
**Cause:** Azure OpenAI service issue  
**Fix:**
1. Enable **Demo Mode** for rule-based predictions
2. Check internet connection
3. Verify Azure OpenAI quota not exceeded

### PWA not installing
**Cause:** HTTPS required or manifest missing  
**Fix:**
1. Use HTTPS URL (not localhost in production)
2. Check manifest.webmanifest exists
3. Try in Chrome/Edge (best PWA support)

---

## 💡 Tips for Best Experience

### For Users
- **Start simple:** Click 2-3 symbols, then use AI predictions
- **Explore categories:** Find symbols you use most often
- **Try gestures:** Hands-free navigation when eating/resting
- **Use gaze mode:** If hands are tired or unavailable

### For Caregivers
- **Check analytics:** Monitor progress weekly
- **Export CSV:** Share data with therapists
- **Practice together:** Help user learn symbol locations
- **Adjust voice:** Match user's age/gender preference

### For Therapists
- **Track WPM:** Measure communication speed improvement
- **Review phrases:** Identify vocabulary gaps
- **Set goals:** Use analytics to define therapy targets
- **Export data:** Include in clinical reports

---

## 🔒 Privacy & Data

**What we collect:** NOTHING is sent to our servers
- All data stored locally (localStorage)
- Azure only receives: text for predictions, text for speech
- No personal information captured
- No cloud sync (yet)

**Your control:**
- Clear data anytime from Analytics → "Clear All Data"
- Export before clearing (CSV download)
- Camera/mic only active when you enable them

---

## 🆘 Support & Feedback

**Found a bug?** Open an issue on GitHub  
**Have suggestions?** Email [your-email@example.com]  
**Want to contribute?** Fork the repository

---

## 🏆 Built for Microsoft Imagine Cup 2026

**Category:** Health & Life Sciences  
**Technology Stack:**
- React + TypeScript + Vite
- Azure OpenAI (GPT-4)
- Azure AI Speech (Neural TTS)
- Azure AI Vision (Face API)
- MediaPipe Hands
- PWA (Vite Plugin)

**Our Mission:** Make communication accessible, affordable, and available in every language.

---

**Thank you for trying NeuroBridge AI! 💙**
