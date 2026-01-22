# 🎓 VNR VJIET RAG Chatbot - Complete Setup Guide

## 📋 Table of Contents
1. [What You Have](#what-you-have)
2. [Quick Start](#quick-start)
3. [File Overview](#file-overview)
4. [Step-by-Step Setup](#step-by-step-setup)
5. [How to Use](#how-to-use)
6. [Customization](#customization)
7. [Troubleshooting](#troubleshooting)

---

## 🎯 What You Have

Your chatbot has been converted from a **static keyword-based system** to an **AI-powered RAG (Retrieval-Augmented Generation) system** using Google's Gemini API.

### Key Improvements:
✅ Natural language understanding  
✅ Semantic search (not just keywords)  
✅ AI-generated contextual responses  
✅ Better accuracy and flexibility  
✅ Scalable knowledge base  

---

## ⚡ Quick Start (5 Minutes)

### 1️⃣ Get API Key (2 minutes)
```
1. Go to: https://aistudio.google.com/app/apikey
2. Sign in with Google
3. Click "Create API Key"
4. Copy the key (format: AIza...)
```

### 2️⃣ Choose Your Path

#### Path A: Test Interface (Recommended First)
```
1. Open: test.html
2. Paste API key
3. Click "Initialize RAG System"
4. Try sample queries
```

#### Path B: API Key Manager
```
1. Open: api-key-manager.html
2. Enter and save API key
3. Test connection
4. Then open main app
```

#### Path C: Direct to Main App
```
1. Open: index.html
2. Enter API key when prompted
3. Click chatbot icon (💬)
4. Start chatting!
```

---

## 📁 File Overview

### Core Files (You Need These)
```
├── index.html              Main application with Unity campus tour
├── chatbot.js              RAG chatbot logic
├── knowledge-base.js       RAG implementation & knowledge
├── chatbot.css             Chatbot styling
└── config.js               Configuration settings
```

### Helper Files (Optional but Recommended)
```
├── test.html              Standalone test interface
├── api-key-manager.html   API key management UI
├── README.md              Complete documentation
├── QUICKSTART.md          Quick start guide
└── SUMMARY.md             Conversion summary
```

### Asset Files (Don't Modify)
```
├── Build/                 Unity WebGL build
└── TemplateData/          Unity template assets
```

---

## 🔧 Step-by-Step Setup

### Step 1: Get Your Gemini API Key

1. **Visit Google AI Studio**
   - URL: https://aistudio.google.com/app/apikey
   - Sign in with your Google account

2. **Create API Key**
   - Click "Create API Key"
   - Select "Create API key in new project"
   - Copy the generated key

3. **Save Your Key**
   - Store it safely (you'll need it)
   - Format: `AIza...` (39 characters)

### Step 2: Test Your Setup

#### Option 1: Use Test Interface
```html
1. Double-click test.html
2. Paste your API key in the input field
3. Click "Initialize RAG System"
4. Wait for success message
5. Try these queries:
   - "Where is the library?"
   - "Tell me about CSE department"
   - "What hostel facilities are available?"
```

#### Option 2: Use API Key Manager
```html
1. Open api-key-manager.html
2. Enter API key in "Set/Update API Key" section
3. Click "Save API Key"
4. Click "Test Connection"
5. If successful, proceed to main app
```

### Step 3: Use the Main Application

1. **Open Main App**
   ```
   Double-click index.html
   ```

2. **Enter API Key** (if prompted)
   ```
   Paste your API key
   Click OK
   Key is saved in browser
   ```

3. **Start Chatting**
   ```
   Click chatbot icon (💬) bottom-right
   Type your question
   Press Enter or click send (➤)
   ```

---

## 💬 How to Use

### Starting a Conversation

1. **Open the Chatbot**
   - Click the floating icon (💬)
   - Chatbot window appears

2. **Ask Questions**
   - Type naturally (like talking to a person)
   - Examples:
     ```
     "Where can I find the Computer Science department?"
     "Tell me about the library facilities"
     "How do I get admission to VNR VJIET?"
     "Which companies come for campus placements?"
     "Where is the cafeteria located?"
     ```

3. **First Query Notice**
   - First question takes 2-5 seconds (initializing)
   - Shows: "🔄 Initializing AI knowledge base..."
   - Subsequent queries are faster (1-3 seconds)

### Best Practices

✅ **Be Specific**
```
Good: "Where is the CSE department lab?"
Bad: "CSE?"
```

✅ **Use Natural Language**
```
Good: "How can I reach the library from the main gate?"
Bad: "library direction"
```

✅ **Ask Follow-ups**
```
First: "Tell me about hostels"
Follow-up: "What are the mess timings?"
```

---

## 🎨 Customization

### 1. Adjust RAG Parameters

Edit `config.js`:

```javascript
// Retrieval settings
rag: {
  topK: 5,                    // How many docs to retrieve (3-10)
  minSimilarityScore: 0.3,   // Similarity threshold (0.0-1.0)
}

// Generation settings
generation: {
  temperature: 0.7,           // Creativity (0.0=focused, 1.0=creative)
  maxOutputTokens: 500,       // Response length (200-1000)
}
```

### 2. Add Knowledge

Edit `knowledge-base.js` → `prepareDocuments()`:

```javascript
// Add new document
docs.push({
  id: 'new_facility',
  content: 'Description of new facility with relevant details...',
  metadata: { type: 'facility', name: 'New Facility' }
});
```

### 3. Customize Appearance

Edit `chatbot.css`:

```css
/* Change chatbot colors */
#chatbot-header {
  background: linear-gradient(135deg, #your-color1 0%, #your-color2 100%);
}

/* Change message bubble colors */
.bot-message {
  background: #your-color;
}
```

### 4. Modify System Prompt

Edit `config.js` → `prompts.systemPrompt`:

```javascript
systemPrompt: `You are a helpful assistant for VNR VJIET.
Your custom instructions here...
Be friendly and concise.`
```

---

## 🔐 API Key Management

### Store API Key
```javascript
localStorage.setItem('gemini_api_key', 'your-key');
```

### Retrieve API Key
```javascript
const key = localStorage.getItem('gemini_api_key');
```

### Reset API Key

**Method 1: Browser Console**
```javascript
resetApiKey()  // Type this in console (F12)
```

**Method 2: API Key Manager**
```
1. Open api-key-manager.html
2. Click "Delete API Key"
3. Enter new key
```

**Method 3: Manual**
```
1. Open DevTools (F12)
2. Application → Local Storage
3. Delete 'gemini_api_key'
4. Refresh page
```

---

## 🐛 Troubleshooting

### Issue: "API key is required"

**Cause**: No API key or invalid key

**Solutions**:
1. Get new key from Google AI Studio
2. Check key format (should start with `AIza`)
3. Use api-key-manager.html to test key
4. Clear browser cache and retry

---

### Issue: "Initializing knowledge base" takes too long

**Cause**: Generating embeddings (30+ documents)

**Normal Behavior**:
- First query: 2-5 seconds
- Subsequent queries: 1-3 seconds

**If > 10 seconds**:
1. Check internet connection
2. Check browser console (F12) for errors
3. Verify API key is valid
4. Try refreshing page

---

### Issue: "API quota exceeded"

**Cause**: Free tier limit reached

**Solutions**:
1. Wait 24 hours (quota resets daily)
2. Create new API key
3. Upgrade to paid tier (if needed)

**Quota Info**:
- Free tier: 60 requests/minute
- Usually enough for personal use

---

### Issue: Chatbot not responding

**Diagnosis**:
```
1. Open browser console (F12)
2. Look for red error messages
3. Check network tab for failed requests
```

**Solutions**:
1. Verify API key: Use api-key-manager.html → Test Connection
2. Check internet connection
3. Clear browser cache
4. Try in incognito mode
5. Try different browser

---

### Issue: Wrong or irrelevant answers

**Causes & Solutions**:

1. **Not enough context retrieved**
   ```javascript
   // In config.js, increase topK
   rag: { topK: 7 }  // from 5 to 7
   ```

2. **Temperature too high**
   ```javascript
   // In config.js, lower temperature
   generation: { temperature: 0.5 }  // from 0.7
   ```

3. **Knowledge not in database**
   - Add information to knowledge-base.js
   - Update prepareDocuments() method

---

## 📊 Performance Tips

### Optimize Initial Load
```javascript
// Reduce number of documents if needed
// Edit knowledge-base.js → prepareDocuments()
// Combine similar documents
```

### Improve Response Time
```javascript
// config.js
rag: {
  topK: 3,  // Retrieve fewer docs (faster)
}
generation: {
  maxOutputTokens: 300,  // Shorter responses
}
```

### Better Accuracy
```javascript
// config.js
rag: {
  topK: 7,  // Retrieve more context
}
generation: {
  temperature: 0.5,  // More focused responses
}
```

---

## 🧪 Testing Checklist

Before deploying, test these scenarios:

### Basic Functionality
- [ ] API key prompt appears
- [ ] Chatbot icon visible
- [ ] Chatbot opens/closes
- [ ] Input field accepts text
- [ ] Send button works
- [ ] Messages display correctly

### RAG System
- [ ] Initialization message shows
- [ ] First query completes (2-5s)
- [ ] Subsequent queries faster (1-3s)
- [ ] Responses are relevant
- [ ] Context is appropriate

### Sample Queries (Try All)
- [ ] "Where is the library?"
- [ ] "Tell me about CSE department"
- [ ] "What hostel facilities are available?"
- [ ] "How do I get admission?"
- [ ] "Which companies visit for placements?"
- [ ] "Where is the cafeteria?"
- [ ] "Tell me about VNR VJIET"

### Error Handling
- [ ] Invalid API key → Proper error message
- [ ] No internet → Network error message
- [ ] Empty input → No action (correct)
- [ ] Quota exceeded → Quota error message

---

## 📚 Additional Resources

### Documentation
- `README.md` - Complete technical documentation
- `QUICKSTART.md` - Fast setup guide
- `SUMMARY.md` - Conversion details

### External Links
- [Google AI Studio](https://aistudio.google.com/app/apikey) - Get API keys
- [Gemini API Docs](https://ai.google.dev/docs) - API documentation
- [RAG Overview](https://cloud.google.com/use-cases/retrieval-augmented-generation) - Learn about RAG

### Test Interfaces
- `test.html` - Standalone test page
- `api-key-manager.html` - Key management UI

---

## 🎯 Success Criteria

Your setup is successful when:

✅ API key is accepted and saved  
✅ Initialization completes without errors  
✅ Sample queries return relevant answers  
✅ Response time is 1-3 seconds  
✅ Chatbot UI works smoothly  
✅ No console errors  

---

## 💡 Pro Tips

1. **Use test.html First**: Always test with test.html before the main app
2. **Save API Key**: Use api-key-manager.html for easy key management
3. **Monitor Console**: Keep F12 open during testing for debugging
4. **Natural Language**: Ask questions like you're talking to a person
5. **Be Patient**: First query initializes the system (2-5 seconds)
6. **Clear Cache**: If issues persist, clear browser cache
7. **Incognito Mode**: Test in incognito to rule out cache issues

---

## 🚀 You're Ready!

Your RAG-powered chatbot is fully configured and ready to use. 

### Next Steps:
1. ✅ Get your Gemini API key
2. ✅ Test with test.html
3. ✅ Use the main application
4. ✅ Customize as needed

### Need Help?
- Check browser console (F12)
- Review troubleshooting section
- Test API key with api-key-manager.html
- Consult README.md for details

---

**Enjoy your AI-powered campus assistant!** 🎓✨

Made with ❤️ for VNR VJIET
