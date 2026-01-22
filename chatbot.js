// Chatbot Logic with RAG and Gemini API Integration
class VNRCampusChatbot {
  constructor(apiKey) {
    this.conversationHistory = [];
    this.maxHistoryLength = 10;
    this.ragKB = null;
    this.apiKey = apiKey;
    this.isInitializing = false;
  }

  // Initialize RAG knowledge base
  async initialize() {
    if (this.ragKB || this.isInitializing) return;
    
    this.isInitializing = true;
    try {
      this.ragKB = new RAGKnowledgeBase(this.apiKey);
      await this.ragKB.initialize();
      console.log('RAG Knowledge Base initialized successfully');
    } catch (error) {
      console.error('Failed to initialize RAG KB:', error);
      throw error;
    } finally {
      this.isInitializing = false;
    }
  }

  // Main chat method
  async chat(userQuery) {
    try {
      // Initialize on first use
      if (!this.ragKB) {
        await this.initialize();
      }

      // Get response using RAG
      const response = await this.ragKB.query(userQuery);

      // Add to conversation history
      this.conversationHistory.push({
        user: userQuery,
        bot: response,
        timestamp: new Date()
      });

      // Keep history limited
      if (this.conversationHistory.length > this.maxHistoryLength) {
        this.conversationHistory.shift();
      }

      return response;
    } catch (error) {
      console.error("Chat error:", error);
      
      if (error.message.includes('API key')) {
        return "❌ API Error: Please check if your Gemini API key is valid. You can get a free API key from Google AI Studio.";
      } else if (error.message.includes('quota')) {
        return "❌ API quota exceeded. Please try again later or check your Gemini API quota.";
      } else {
        return "I'm sorry, I encountered an error processing your request. Please try again.";
      }
    }
  }

  // Get conversation history
  getHistory() {
    return this.conversationHistory;
  }

  // Clear conversation history
  clearHistory() {
    this.conversationHistory = [];
  }
}

// UI Controller
class ChatbotUI {
  constructor(chatbot) {
    this.chatbot = chatbot;
    this.isOpen = false;
    this.isProcessing = false;
    this.initializeUI();
    this.attachEventListeners();
  }

  initializeUI() {
    // Create floating icon
    const icon = document.createElement("div");
    icon.id = "chatbot-icon";
    icon.innerHTML = "💬";
    icon.title = "Chat with VNR VJIET Assistant";
    document.body.appendChild(icon);
    this.icon = icon;

    // Create chatbot container
    const container = document.createElement("div");
    container.id = "chatbot-container";
    container.innerHTML = `
      <div id="chatbot-header">
        <div id="chatbot-title">
          <span>🎓</span>
          <span>VNR VJIET Assistant</span>
        </div>
        <button id="close-btn">✕</button>
      </div>
      <div id="chatbot-messages">
        <div class="welcome-message fade-in">
          <h3>👋 Welcome to VNR VJIET Campus Assistant!</h3>
          <p>🤖 <strong>Powered by AI (Gemini + RAG)</strong></p>
          <p>I use Retrieval-Augmented Generation to provide accurate answers about:</p>
          <p>📍 Campus navigation and directions<br>
          🏢 Information about departments and facilities<br>
          📚 Library, cafeteria, and hostel details<br>
          🎯 Admissions and placements<br>
          📞 General campus information</p>
          <p style="margin-top: 10px; font-size: 12px; color: #999;">Ask me anything about VNR VJIET campus!</p>
        </div>
      </div>
      <div id="chatbot-input-container">
        <input type="text" id="chatbot-input" placeholder="Ask about VNR VJIET campus..." />
        <button id="send-btn">➤</button>
      </div>
    `;

    document.body.appendChild(container);
    this.container = container;
    this.messagesContainer = document.getElementById("chatbot-messages");
    this.input = document.getElementById("chatbot-input");
    this.sendBtn = document.getElementById("send-btn");
  }

  attachEventListeners() {
    // Icon click to open
    this.icon.addEventListener("click", () => {
      this.openChatbot();
    });

    // Close button - use event delegation
    this.container.addEventListener("click", (e) => {
      if (e.target.id === "close-btn") {
        this.closeChatbot();
      }
    });

    // Send button - use event delegation
    this.container.addEventListener("click", (e) => {
      if (e.target.id === "send-btn") {
        console.log("Send button clicked!");
        this.sendMessage();
      }
    });

    // Input event handling - Stop propagation to prevent Unity interference
    // We need to handle this at the capture phase to prevent Unity from stealing events
    const stopPropagationForInput = (e) => {
      // Check if target is an input field (ours or any other future inputs)
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') {
        // Prevent Unity from seeing this event
        e.stopImmediatePropagation();
      }
    };

    // Add capture phase listeners to window to intercept events before Unity gets them
    // Use capture=true to run before bubbling listeners
    window.addEventListener('keydown', stopPropagationForInput, true);
    window.addEventListener('keypress', stopPropagationForInput, true);
    window.addEventListener('keyup', stopPropagationForInput, true);

    if (this.input) {
      this.input.addEventListener("keydown", (e) => {
        // Also stop bubbling just in case and prevent other handlers
        e.stopImmediatePropagation();
        
        if (e.key === "Enter" && !this.isProcessing) {
          console.log("Enter key pressed!");
          this.sendMessage();
        }
      });
      
      // Also stop keyup to be safe
      this.input.addEventListener("keyup", (e) => {
        e.stopImmediatePropagation();
      });
    }
  }

  openChatbot() {
    this.isOpen = true;
    this.container.classList.add("open");
    this.icon.classList.add("hidden");
    // Ensure input is enabled and focused with a small delay
    setTimeout(() => {
      const input = document.getElementById("chatbot-input");
      const sendBtn = document.getElementById("send-btn");
      if (input) {
        input.disabled = false;
        input.focus();
        console.log("Input enabled and focused");
      }
      if (sendBtn) {
        sendBtn.disabled = false;
      }
    }, 100);
  }

  closeChatbot() {
    this.isOpen = false;
    this.container.classList.remove("open");
    this.icon.classList.remove("hidden");
  }

  addMessage(text, isUser = false, isError = false) {
    const messageDiv = document.createElement("div");
    messageDiv.className = `message ${isUser ? "user-message" : "bot-message"} ${isError ? "error" : ""}`;
    messageDiv.textContent = text;
    this.messagesContainer.appendChild(messageDiv);
    this.scrollToBottom();
  }

  showTypingIndicator() {
    const indicator = document.createElement("div");
    indicator.className = "typing-indicator";
    indicator.id = "typing-indicator";
    indicator.innerHTML = "<span></span><span></span><span></span>";
    this.messagesContainer.appendChild(indicator);
    this.scrollToBottom();
  }

  removeTypingIndicator() {
    const indicator = document.getElementById("typing-indicator");
    if (indicator) {
      indicator.remove();
    }
  }

  scrollToBottom() {
    this.messagesContainer.scrollTop = this.messagesContainer.scrollHeight;
  }

  async sendMessage() {
    // Get fresh reference to input element
    const inputElement = document.getElementById("chatbot-input");
    if (!inputElement) {
      console.error("Input element not found!");
      return;
    }
    
    const message = inputElement.value.trim();
    
    console.log("Send message called:", message);
    console.log("Input element:", inputElement);
    console.log("Input value:", inputElement.value);
    
    if (!message || this.isProcessing) {
      console.log("Message empty or processing:", !message, this.isProcessing);
      return;
    }

    // Add user message
    this.addMessage(message, true);
    inputElement.value = "";
    
    // Disable input while processing
    this.isProcessing = true;
    const sendBtn = document.getElementById("send-btn");
    if (sendBtn) sendBtn.disabled = true;
    inputElement.disabled = true;
    
    // Show typing indicator
    this.showTypingIndicator();

    try {
      // Get response from chatbot
      console.log("Calling chatbot API...");
      
      // Show initialization message on first query
      if (!this.chatbot.ragKB && !this.chatbot.isInitializing) {
        this.removeTypingIndicator();
        this.addMessage("🔄 Initializing AI knowledge base... This may take a moment on first use.");
        this.showTypingIndicator();
      }
      
      const response = await this.chatbot.chat(message);
      console.log("Got response:", response);
      
      // Remove typing indicator
      this.removeTypingIndicator();
      
      // Add bot response
      this.addMessage(response);
    } catch (error) {
      // Remove typing indicator
      this.removeTypingIndicator();
      
      // Show error message
      this.addMessage(
        "I apologize, but I'm having trouble connecting to the AI service. Please check your API key and try again.",
        false,
        true
      );
      console.error("Error:", error);
    } finally {
      // Re-enable input
      this.isProcessing = false;
      if (sendBtn) sendBtn.disabled = false;
      inputElement.disabled = false;
      inputElement.focus();
    }
  }
}

// Initialize the chatbot when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  // Prompt user for API key
  let apiKey = localStorage.getItem('gemini_api_key');
  
  if (!apiKey) {
    apiKey = prompt('Please enter your Gemini API Key:\n\n(Get a free API key from: https://aistudio.google.com/app/apikey)\n\nThe key will be stored locally in your browser.');
    
    if (!apiKey) {
      alert('API key is required to use the chatbot. Please refresh the page to enter your API key.');
      return;
    }
    
    // Store API key in localStorage
    localStorage.setItem('gemini_api_key', apiKey);
  }
  
  // Initialize chatbot with API key
  const chatbot = new VNRCampusChatbot(apiKey);
  
  // Initialize UI
  const chatbotUI = new ChatbotUI(chatbot);
  
  console.log("VNR VJIET Campus RAG Chatbot initialized successfully!");
  
  // Add a button to clear/reset API key (hidden in the UI but accessible via console)
  window.resetApiKey = () => {
    localStorage.removeItem('gemini_api_key');
    location.reload();
  };
  
  console.log("To reset API key, type: resetApiKey()");
});
