// Configuration file for RAG Chatbot
const RAG_CONFIG = {
  // Gemini API Configuration
  api: {
    baseUrl: 'https://generativelanguage.googleapis.com/v1beta',
    embeddingModel: 'text-embedding-004',
    generationModel: 'gemini-1.5-flash',
    embeddingDimensions: 768
  },

  // RAG Configuration
  rag: {
    topK: 5,                    // Number of documents to retrieve
    minSimilarityScore: 0.3,   // Minimum similarity threshold
    contextSeparator: '\n\n'    // Separator between context documents
  },

  // Generation Configuration
  generation: {
    temperature: 0.7,           // 0.0 = focused, 1.0 = creative
    maxOutputTokens: 500,       // Maximum response length
    topP: 0.95,
    topK: 40
  },

  // UI Configuration
  ui: {
    maxHistoryLength: 10,       // Number of conversation turns to keep
    typingDelay: 600,           // Simulated typing delay (ms)
    enableMarkdown: true,       // Enable markdown formatting in responses
    showDebugInfo: false        // Show debug information in console
  },

  // System Prompts
  prompts: {
    systemPrompt: `You are a helpful campus assistant for VNR VJIET (Vallurupalli Nageswara Rao Vignana Jyothi Institute of Engineering and Technology). 

Use the following context from the knowledge base to answer the user's question. Be friendly, concise, and helpful. If the information is not in the context, politely say you don't have that specific information and suggest contacting the college office.`,
    
    fallbackResponse: "I'm sorry, I couldn't find specific information matching your query. Please ask about locations, departments, facilities, admissions, or placements.",
    
    errorMessages: {
      apiKey: "❌ API Error: Please check if your Gemini API key is valid. You can get a free API key from Google AI Studio.",
      quota: "❌ API quota exceeded. Please try again later or check your Gemini API quota.",
      network: "❌ Network error. Please check your internet connection and try again.",
      general: "I'm sorry, I encountered an error processing your request. Please try again."
    }
  }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = RAG_CONFIG;
}
