// RAG-based Knowledge Base for VNR VJIET Campus using Gemini API
class RAGKnowledgeBase {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.baseUrl = 'https://generativelanguage.googleapis.com/v1beta';
    this.documents = [];
    this.embeddings = [];
    this.isInitialized = false;
  }

  // Initialize knowledge base with documents
  async initialize() {
    if (this.isInitialized) return;

    // Prepare documents from campus data
    this.documents = this.prepareDocuments();
    
    // Generate embeddings for all documents
    console.log('Generating embeddings for knowledge base...');
    this.embeddings = await this.generateEmbeddingsForDocuments();
    
    this.isInitialized = true;
    console.log(`Knowledge base initialized with ${this.documents.length} documents`);
  }

  // Prepare documents from the campus knowledge base
  prepareDocuments() {
    const docs = [];

    // College information
    docs.push({
      id: 'college_info',
      content: 'VNR VJIET (Vallurupalli Nageswara Rao Vignana Jyothi Institute of Engineering and Technology) is a private engineering college located in Hyderabad, Telangana, India. The college is situated at Bachupally, Nizampet Road, Hyderabad - 500090. It was established in 1995 and is affiliated to Jawaharlal Nehru Technological University Hyderabad (JNTUH). The college has NAAC A+ Grade and NBA Accreditation. It is among the top engineering colleges in Telangana.',
      metadata: { type: 'general_info' }
    });

    // Departments
    const departments = [
      { name: 'Computer Science and Engineering', short: 'CSE', desc: 'Offers B.Tech and M.Tech programs in Computer Science' },
      { name: 'Electronics and Communication Engineering', short: 'ECE', desc: 'Focuses on electronics, communication systems, and embedded systems' },
      { name: 'Electrical and Electronics Engineering', short: 'EEE', desc: 'Specializes in electrical systems and power engineering' },
      { name: 'Mechanical Engineering', short: 'MECH', desc: 'Covers design, manufacturing, and thermal engineering' },
      { name: 'Civil Engineering', short: 'CIVIL', desc: 'Deals with construction, structures, and infrastructure' },
      { name: 'Information Technology', short: 'IT', desc: 'Focuses on software development and IT systems' }
    ];

    departments.forEach((dept, idx) => {
      docs.push({
        id: `dept_${idx}`,
        content: `The ${dept.name} (${dept.short}) department at VNR VJIET ${dept.desc}. Students can pursue engineering degrees in this field.`,
        metadata: { type: 'department', department: dept.short }
      });
    });

    // Facilities
    const facilities = [
      { name: 'Central Library', desc: 'Well-stocked library with thousands of books, journals, and digital resources', location: 'Central Block' },
      { name: 'Computer Labs', desc: 'State-of-the-art computer laboratories with latest hardware and software', location: 'CSE and IT Blocks' },
      { name: 'Auditorium', desc: 'Large auditorium for events, seminars, and cultural activities with 1000+ seating capacity', location: 'Main Block' },
      { name: 'Cafeteria', desc: 'Multi-cuisine cafeteria serving breakfast, lunch, and snacks', location: 'Ground Floor, Main Block' },
      { name: 'Sports Complex', desc: 'Indoor and outdoor sports facilities including basketball, cricket, football', location: 'Campus Ground' },
      { name: 'Hostel', desc: 'Separate hostels for boys and girls with modern amenities', location: 'Campus Premises' },
      { name: 'Seminar Halls', desc: 'Multiple seminar halls equipped with projectors and audio systems', location: 'Various blocks' },
      { name: 'Laboratories', desc: 'Well-equipped laboratories for all engineering departments', location: 'Department-specific blocks' }
    ];

    facilities.forEach((facility, idx) => {
      docs.push({
        id: `facility_${idx}`,
        content: `${facility.name} at VNR VJIET: ${facility.desc}. It is located at ${facility.location}.`,
        metadata: { type: 'facility', name: facility.name }
      });
    });

    // Navigation points
    const navPoints = [
      { loc: 'Main Gate', desc: 'Primary entrance to the campus', dir: 'Entry point from Bachupally Road' },
      { loc: 'Administrative Block', desc: "Principal's office, administrative offices", dir: 'First building on the right from main gate' },
      { loc: 'CSE Department', desc: 'Computer Science and Engineering department and labs', dir: 'Left side of campus, second floor of academic block' },
      { loc: 'ECE Department', desc: 'Electronics and Communication Engineering department', dir: 'Right side of academic block, third floor' },
      { loc: 'Library', desc: 'Central Library with study areas', dir: 'Central building, accessible from main corridor' },
      { loc: 'Cafeteria', desc: 'Food court and dining area', dir: 'Ground floor of main block, near the parking area' },
      { loc: 'Auditorium', desc: 'Main auditorium for events', dir: 'Separate building adjacent to main block' },
      { loc: 'Playground', desc: 'Sports ground and outdoor facilities', dir: 'Behind the main academic blocks' },
      { loc: 'Parking Area', desc: 'Vehicle parking for students and staff', dir: 'Near the main gate and cafeteria' },
      { loc: 'Hostel Blocks', desc: 'Student residential facilities', dir: 'Separate area on campus premises' }
    ];

    navPoints.forEach((nav, idx) => {
      docs.push({
        id: `nav_${idx}`,
        content: `${nav.loc} at VNR VJIET: ${nav.desc}. Directions: ${nav.dir}`,
        metadata: { type: 'navigation', location: nav.loc }
      });
    });

    // Common information
    docs.push({
      id: 'admissions',
      content: 'VNR VJIET admissions are conducted through TS EAMCET for B.Tech programs. The college also offers M.Tech and MBA programs. For admission details, visit the college website or contact the admission office.',
      metadata: { type: 'admissions' }
    });

    docs.push({
      id: 'placements',
      content: 'VNR VJIET has an excellent placement record with top companies like TCS, Infosys, Wipro, Cognizant, Amazon, Microsoft, and more visiting the campus. The Training and Placement cell actively coordinates placement drives.',
      metadata: { type: 'placements' }
    });

    docs.push({
      id: 'fees',
      content: 'The fee structure at VNR VJIET varies by program and category. For detailed fee information, please contact the college admission office or visit the official website.',
      metadata: { type: 'fees' }
    });

    docs.push({
      id: 'hostel_info',
      content: 'VNR VJIET provides separate hostel facilities for boys and girls with modern amenities including Wi-Fi, mess, and recreational facilities. Hostels are located within the campus premises.',
      metadata: { type: 'hostel' }
    });

    docs.push({
      id: 'library_info',
      content: 'The Central Library at VNR VJIET is well-stocked with thousands of books, journals, e-resources, and digital materials. It is located in the central block and provides a conducive environment for studying.',
      metadata: { type: 'library' }
    });

    docs.push({
      id: 'sports_info',
      content: 'VNR VJIET has excellent sports facilities including indoor and outdoor games. The sports complex includes facilities for cricket, football, basketball, volleyball, and indoor games.',
      metadata: { type: 'sports' }
    });

    return docs;
  }

  // Generate embeddings for all documents
  async generateEmbeddingsForDocuments() {
    const embeddings = [];
    
    for (const doc of this.documents) {
      try {
        const embedding = await this.generateEmbedding(doc.content);
        embeddings.push(embedding);
      } catch (error) {
        console.error(`Error generating embedding for document ${doc.id}:`, error);
        // Use zero vector as fallback
        embeddings.push(new Array(768).fill(0));
      }
    }
    
    return embeddings;
  }

  // Generate embedding using Gemini API
  async generateEmbedding(text) {
    const url = `${this.baseUrl}/models/text-embedding-004:embedContent?key=${this.apiKey}`;
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'models/text-embedding-004',
        content: {
          parts: [{
            text: text
          }]
        }
      })
    });

    if (!response.ok) {
      throw new Error(`Embedding API error: ${response.statusText}`);
    }

    const data = await response.json();
    return data.embedding.values;
  }

  // Calculate cosine similarity between two vectors
  cosineSimilarity(a, b) {
    const dotProduct = a.reduce((sum, val, i) => sum + val * b[i], 0);
    const magnitudeA = Math.sqrt(a.reduce((sum, val) => sum + val * val, 0));
    const magnitudeB = Math.sqrt(b.reduce((sum, val) => sum + val * val, 0));
    return dotProduct / (magnitudeA * magnitudeB);
  }

  // Retrieve relevant documents based on query
  async retrieveRelevantDocs(query, topK = 5) {
    if (!this.isInitialized) {
      await this.initialize();
    }

    // Generate embedding for the query
    const queryEmbedding = await this.generateEmbedding(query);

    // Calculate similarity scores
    const scores = this.embeddings.map((docEmbedding, idx) => ({
      index: idx,
      score: this.cosineSimilarity(queryEmbedding, docEmbedding),
      document: this.documents[idx]
    }));

    // Sort by similarity and get top K
    scores.sort((a, b) => b.score - a.score);
    return scores.slice(0, topK);
  }

  // Generate response using Gemini with retrieved context
  async generateResponse(query, retrievedDocs) {
    const context = retrievedDocs
      .map(doc => doc.document.content)
      .join('\n\n');

    const prompt = `You are a helpful campus assistant for VNR VJIET (Vallurupalli Nageswara Rao Vignana Jyothi Institute of Engineering and Technology). 

Use the following context from the knowledge base to answer the user's question. Be friendly, concise, and helpful. If the information is not in the context, politely say you don't have that specific information and suggest contacting the college office.

Context:
${context}

User Question: ${query}

Answer:`;

    const url = `${this.baseUrl}/models/gemini-1.5-flash:generateContent?key=${this.apiKey}`;
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contents: [{
          parts: [{
            text: prompt
          }]
        }],
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 500,
        }
      })
    });

    if (!response.ok) {
      throw new Error(`Gemini API error: ${response.statusText}`);
    }

    const data = await response.json();
    return data.candidates[0].content.parts[0].text;
  }

  // Main method to query the RAG system
  async query(userQuery) {
    try {
      // Retrieve relevant documents
      const relevantDocs = await this.retrieveRelevantDocs(userQuery);
      
      // Generate response using Gemini with context
      const response = await this.generateResponse(userQuery, relevantDocs);
      
      return response;
    } catch (error) {
      console.error('RAG query error:', error);
      throw error;
    }
  }
}

// Legacy support - keeping the old structure for compatibility
const CAMPUS_KNOWLEDGE_BASE = {
  // College Information
  college: {
    name: "VNR VJIET",
    fullName: "Vallurupalli Nageswara Rao Vignana Jyothi Institute of Engineering and Technology",
    location: "Hyderabad, Telangana, India",
    address: "Bachupally, Nizampet Road, Hyderabad - 500090",
    established: "1995",
    type: "Private Engineering College",
    affiliation: "Jawaharlal Nehru Technological University Hyderabad (JNTUH)",
    accreditation: "NAAC A+ Grade, NBA Accredited",
    ranking: "Among top engineering colleges in Telangana"
  },

  // Departments
  departments: [
    {
      name: "Computer Science and Engineering",
      shortName: "CSE",
      description: "Offers B.Tech and M.Tech programs in Computer Science"
    },
    {
      name: "Electronics and Communication Engineering",
      shortName: "ECE",
      description: "Focuses on electronics, communication systems, and embedded systems"
    },
    {
      name: "Electrical and Electronics Engineering",
      shortName: "EEE",
      description: "Specializes in electrical systems and power engineering"
    },
    {
      name: "Mechanical Engineering",
      shortName: "MECH",
      description: "Covers design, manufacturing, and thermal engineering"
    },
    {
      name: "Civil Engineering",
      shortName: "CIVIL",
      description: "Deals with construction, structures, and infrastructure"
    },
    {
      name: "Information Technology",
      shortName: "IT",
      description: "Focuses on software development and IT systems"
    }
  ],

  // Campus Facilities
  facilities: [
    {
      name: "Central Library",
      description: "Well-stocked library with thousands of books, journals, and digital resources",
      location: "Central Block"
    },
    {
      name: "Computer Labs",
      description: "State-of-the-art computer laboratories with latest hardware and software",
      location: "CSE and IT Blocks"
    },
    {
      name: "Auditorium",
      description: "Large auditorium for events, seminars, and cultural activities",
      location: "Main Block",
      capacity: "1000+ seating"
    },
    {
      name: "Cafeteria",
      description: "Multi-cuisine cafeteria serving breakfast, lunch, and snacks",
      location: "Ground Floor, Main Block"
    },
    {
      name: "Sports Complex",
      description: "Indoor and outdoor sports facilities including basketball, cricket, football",
      location: "Campus Ground"
    },
    {
      name: "Hostel",
      description: "Separate hostels for boys and girls with modern amenities",
      location: "Campus Premises"
    },
    {
      name: "Seminar Halls",
      description: "Multiple seminar halls equipped with projectors and audio systems",
      location: "Various blocks"
    },
    {
      name: "Laboratories",
      description: "Well-equipped laboratories for all engineering departments",
      location: "Department-specific blocks"
    }
  ],

  // Navigation Points - Common Campus Locations
  navigation: [
    {
      location: "Main Gate",
      description: "Primary entrance to the campus",
      directions: "Entry point from Bachupally Road"
    },
    {
      location: "Administrative Block",
      description: "Principal's office, administrative offices",
      directions: "First building on the right from main gate"
    },
    {
      location: "CSE Department",
      description: "Computer Science and Engineering department and labs",
      directions: "Left side of campus, second floor of academic block"
    },
    {
      location: "ECE Department",
      description: "Electronics and Communication Engineering department",
      directions: "Right side of academic block, third floor"
    },
    {
      location: "Library",
      description: "Central Library with study areas",
      directions: "Central building, accessible from main corridor"
    },
    {
      location: "Cafeteria",
      description: "Food court and dining area",
      directions: "Ground floor of main block, near the parking area"
    },
    {
      location: "Auditorium",
      description: "Main auditorium for events",
      directions: "Separate building adjacent to main block"
    },
    {
      location: "Playground",
      description: "Sports ground and outdoor facilities",
      directions: "Behind the main academic blocks"
    },
    {
      location: "Parking Area",
      description: "Vehicle parking for students and staff",
      directions: "Near the main gate and cafeteria"
    },
    {
      location: "Hostel Blocks",
      description: "Student residential facilities",
      directions: "Separate area on campus premises"
    }
  ],

  // Common Queries and Responses
  commonQueries: [
    {
      keywords: ["admission", "admissions", "apply", "entrance"],
      response: "VNR VJIET admissions are conducted through TS EAMCET for B.Tech programs. The college also offers M.Tech and MBA programs. For admission details, visit the college website or contact the admission office."
    },
    {
      keywords: ["placement", "placements", "companies", "job"],
      response: "VNR VJIET has an excellent placement record with top companies like TCS, Infosys, Wipro, Cognizant, Amazon, Microsoft, and more visiting the campus. The Training and Placement cell actively coordinates placement drives."
    },
    {
      keywords: ["fee", "fees", "tuition", "cost"],
      response: "The fee structure varies by program and category. For detailed fee information, please contact the college admission office or visit the official website."
    },
    {
      keywords: ["hostel", "accommodation", "residence"],
      response: "VNR VJIET provides separate hostel facilities for boys and girls with modern amenities including Wi-Fi, mess, and recreational facilities. Hostels are located within the campus premises."
    },
    {
      keywords: ["library", "books", "reading"],
      response: "The Central Library at VNR VJIET is well-stocked with thousands of books, journals, e-resources, and digital materials. It's located in the central block and provides a conducive environment for studying."
    },
    {
      keywords: ["location", "address", "where", "reach", "directions"],
      response: "VNR VJIET is located at Bachupally, Nizampet Road, Hyderabad - 500090, Telangana. It's easily accessible from various parts of Hyderabad."
    },
    {
      keywords: ["cafeteria", "food", "canteen", "mess"],
      response: "The campus cafeteria is located on the ground floor of the main block. It serves breakfast, lunch, snacks, and beverages with multi-cuisine options at affordable prices."
    },
    {
      keywords: ["sports", "games", "playground"],
      response: "VNR VJIET has excellent sports facilities including indoor and outdoor games. The sports complex includes facilities for cricket, football, basketball, volleyball, and indoor games."
    }
  ],

  // Keywords that indicate campus-related queries
  campusKeywords: [
    "vnr", "vjiet", "college", "campus", "department", "cse", "ece", "eee", "mechanical",
    "library", "cafeteria", "hostel", "auditorium", "lab", "laboratory", "classroom",
    "admission", "placement", "faculty", "student", "course", "degree", "engineering",
    "bachupally", "hyderabad", "building", "block", "location", "navigation", "direction",
    "where", "how to reach", "path", "route", "gate", "entrance", "sports", "ground"
  ]
};

// Function to check if query is campus-related
function isCampusRelated(query) {
  const lowerQuery = query.toLowerCase();
  return CAMPUS_KNOWLEDGE_BASE.campusKeywords.some(keyword => 
    lowerQuery.includes(keyword.toLowerCase())
  );
}

// Function to generate response locally without AI
function generateResponse(query) {
  const lowerQuery = query.toLowerCase();
  
  // 1. Check Common Queries (Highest Priority)
  for (const q of CAMPUS_KNOWLEDGE_BASE.commonQueries) {
    if (q.keywords.some(keyword => lowerQuery.includes(keyword))) {
      return q.response;
    }
  }

  // 2. Navigation/Location Queries
  if (lowerQuery.includes("where") || lowerQuery.includes("location") || 
      lowerQuery.includes("reach") || lowerQuery.includes("direction") || 
      lowerQuery.includes("navigate") || lowerQuery.includes("find")) {
    
    // Check specific navigation points
    for (const nav of CAMPUS_KNOWLEDGE_BASE.navigation) {
      if (lowerQuery.includes(nav.location.toLowerCase())) {
        return `📍 **${nav.location}**\n\n${nav.description}.\n\n👉 **Directions:** ${nav.directions}`;
      }
    }
    
    // Check facilities for location
    for (const facility of CAMPUS_KNOWLEDGE_BASE.facilities) {
      if (lowerQuery.includes(facility.name.toLowerCase())) {
        return `📍 **${facility.name}**\n\n${facility.description}.\n\n📌 **Location:** ${facility.location}`;
      }
    }

    // Check departments for location
    for (const dept of CAMPUS_KNOWLEDGE_BASE.departments) {
      if (lowerQuery.includes(dept.name.toLowerCase()) || lowerQuery.includes(dept.shortName.toLowerCase())) {
        return `📍 **${dept.name} (${dept.shortName})**\n\n${dept.description}.`;
      }
    }
  }

  // 3. Information about Departments
  for (const dept of CAMPUS_KNOWLEDGE_BASE.departments) {
    if (lowerQuery.includes(dept.name.toLowerCase()) || lowerQuery.includes(dept.shortName.toLowerCase())) {
      return `🎓 **${dept.name} (${dept.shortName})**\n\n${dept.description}.`;
    }
  }

  // 4. Information about Facilities
  for (const facility of CAMPUS_KNOWLEDGE_BASE.facilities) {
    if (lowerQuery.includes(facility.name.toLowerCase())) {
      return `🏢 **${facility.name}**\n\n${facility.description}.\n\n📌 **Location:** ${facility.location}`;
    }
  }

  // 5. General College Info
  if (lowerQuery.includes("college") || lowerQuery.includes("about") || lowerQuery.includes("vnr") || lowerQuery.includes("vjiet")) {
    const c = CAMPUS_KNOWLEDGE_BASE.college;
    return `🏫 **${c.name}**\n${c.fullName}\n\n📍 **Location:** ${c.location}\n🏆 **Accreditation:** ${c.accreditation}\n📅 **Established:** ${c.established}`;
  }

  // 6. Default Fallback
  return "I'm sorry, I couldn't find specific information matching your query. Please ask about:\n- Locations (e.g., 'Where is the library?')\n- Departments (e.g., 'Tell me about CSE')\n- Facilities (e.g., 'Hostel info', 'Cafeteria')\n- Admissions or Placements";
}
