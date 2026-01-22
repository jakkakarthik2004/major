# Quick Start Guide - RAG Chatbot

## 🚀 Get Started in 3 Minutes

### Step 1: Get Your Free Gemini API Key (2 minutes)

1. Visit: https://aistudio.google.com/app/apikey
2. Sign in with Google
3. Click "Create API Key"
4. Copy the key (starts with `AIza...`)

### Step 2: Open the Application

#### Option A: Test Page (Recommended for First Time)
1. Open `test.html` in your browser
2. Paste your API key
3. Click "Initialize RAG System"
4. Try the sample queries!

#### Option B: Main Application
1. Open `index.html` in your browser
2. When prompted, paste your API key
3. Click the chatbot icon (💬) in bottom-right

### Step 3: Ask Questions!

Try these sample questions:
- "Where is the library?"
- "Tell me about the CSE department"
- "What hostel facilities are available?"
- "How do I get admission?"
- "Which companies come for placements?"

## 📋 What's Different from Static Version?

### Before (Static):
- ❌ Keyword-based matching
- ❌ Limited understanding
- ❌ Fixed responses
- ❌ No context awareness

### Now (RAG):
- ✅ Semantic understanding
- ✅ AI-powered responses
- ✅ Natural conversation
- ✅ Context-aware answers

## 🔧 Troubleshooting

### Issue: "API key is required"
**Solution**: Make sure you entered a valid Gemini API key from Google AI Studio

### Issue: Slow first response
**Solution**: Normal! The system is generating embeddings. Takes 2-5 seconds initially.

### Issue: "Quota exceeded"
**Solution**: You've hit the free tier limit. Wait 24 hours or create a new API key.

### Issue: Chatbot not opening
**Solution**: 
1. Open browser console (F12)
2. Check for errors
3. Try `resetApiKey()` command

## 🎯 How It Works

```
Your Question
    ↓
Convert to Vector (Embedding)
    ↓
Find Similar Documents (Semantic Search)
    ↓
Send Context + Question to Gemini
    ↓
Get AI Response
    ↓
Display Answer
```

## 💡 Pro Tips

1. **Be specific**: "Where is the CSE lab?" is better than "CSE?"
2. **Natural language**: Ask like you're talking to a person
3. **Multiple questions**: You can ask follow-up questions
4. **Reset if stuck**: Type `resetApiKey()` in console

## 📊 System Information

- **AI Model**: Gemini 1.5 Flash
- **Embedding Model**: text-embedding-004
- **Vector Dimensions**: 768
- **Knowledge Base**: 30+ documents
- **Response Time**: 1-3 seconds

## 🔐 Privacy & Security

- ✅ API key stored locally in your browser
- ✅ No server-side storage
- ✅ All processing via Google Gemini API
- ⚠️ Don't share your API key

## 📞 Need Help?

1. Check `README.md` for detailed documentation
2. Open browser console (F12) for debug info
3. Type `resetApiKey()` to reset configuration

## ⭐ Next Steps

After testing:
1. Customize knowledge base in `knowledge-base.js`
2. Adjust RAG parameters in `config.js`
3. Modify UI styling in `chatbot.css`

---

**Enjoy your AI-powered campus assistant!** 🎓✨
