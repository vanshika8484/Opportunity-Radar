export const questionsDatabase = {
  // Company-specific questions
  companies: {
    google: {
      general: [
        "Why do you want to work at Google?",
        "How do you align with Google's mission to organize the world's information?",
        "Describe a situation where you demonstrated 'Googleyness'",
        "How do you handle ambiguity in projects?",
      ],
      culture: [
        "Tell us about a time you failed and what you learned",
        "How do you stay updated with the latest technology trends?",
      ],
    },
    amazon: {
      general: [
        "Tell me about a time you demonstrated customer obsession",
        "Describe a situation where you had to dive deep into a problem",
        "Give an example of when you showed ownership",
      ],
      leadership: [
        "Tell me about a time you disagreed with your manager",
        "Describe a situation where you had to earn trust",
      ],
    },
    // Adding Indian IT Companies
    tcs: {
      general: [
        "Why do you want to join Tata Consultancy Services?",
        "What do you know about TCS's core values?",
        "Are you willing to relocate or work in different shifts?",
      ],
    },
    infosys: {
      general: [
        "Why Infosys?",
        "What do you know about the founders of Infosys?",
        "How do you relate to our motto 'Navigate your next'?",
      ],
    },
    wipro: {
      general: [
        "Why do you want to start your career with Wipro?",
        "What do you know about Wipro's recent projects?",
      ],
    },
    // Default Generic Questions (Used if company not found)
    default: {
      general: [
        "Tell me about yourself",
        "Why do you want to work at [COMPANY]?", // [COMPANY] will be replaced automatically
        "What specific value can you bring to [COMPANY]?",
        "What are your strengths and weaknesses?",
        "Where do you see yourself in 5 years?",
        "What do you know about [COMPANY]'s products or services?",
      ],
    },
  },

  // Role-specific questions (remain same)
  roles: {
    "software engineer": {
      technical: [
        "Explain the difference between REST and GraphQL APIs",
        "What is your approach to writing clean, maintainable code?",
        "Describe the SOLID principles and give examples",
        "How do you handle database optimization?",
        "Explain time and space complexity analysis",
      ],
      coding: [
        "Write a function to reverse a linked list",
        "Implement a binary search algorithm",
        "Merge two sorted arrays",
      ],
    },
    "frontend developer": {
      technical: [
        "Explain the Virtual DOM and its benefits",
        "What are React hooks and why were they introduced?",
        "Explain CSS specificity and the box model",
        "How do you optimize website performance?",
        "Explain state management in React applications",
      ],
    },
    "backend developer": {
      technical: [
        "Explain database indexing and when to use it",
        "What are the differences between SQL and NoSQL?",
        "How do you handle authentication and authorization?",
        "Explain caching strategies",
        "How do you design RESTful APIs?",
      ],
    },
    "data scientist": {
      technical: [
        "Explain the bias-variance tradeoff",
        "What is overfitting and how do you prevent it?",
        "Explain different types of cross-validation",
        "Explain gradient descent optimization",
      ],
    },
    default: {
      technical: [
        "Describe your technical background",
        "What technologies are you most comfortable with?",
        "Describe a challenging technical problem you solved",
      ],
      behavioral: [
        "Tell me about yourself",
        "Why are you interested in this role?",
        "Describe your work style",
      ],
    },
  },

  // Behavioral questions
  behavioral: [
    "Tell me about a time you had a conflict with a coworker",
    "Describe a situation where you had to meet a tight deadline",
    "Tell me about your greatest professional achievement",
    "How do you handle criticism?",
    "Describe a time you showed leadership",
    "Tell me about a time you made a mistake",
  ],
};

// SMART GENERATOR FUNCTION
export const generateQuestions = (company, role, count = 10) => {
  const normalizedCompany = company.toLowerCase().trim();
  const normalizedRole = role.toLowerCase().trim();
  const displayCompany = company.charAt(0).toUpperCase() + company.slice(1); // Capitalize for display

  let questions = [];

  // 1. Get Company Questions
  // Check if we have specific questions for this company
  let companyData = questionsDatabase.companies[normalizedCompany];
  
  if (companyData) {
    // If company exists in DB, use its specific questions
    Object.values(companyData).forEach((arr) => {
      questions.push(...arr.map((q) => ({ question: q, category: "Company Specific" })));
    });
  } else {
    // If company DOES NOT exist, use Default but REPLACE [COMPANY] placeholder
    const defaultQuestions = questionsDatabase.companies.default.general;
    questions.push(...defaultQuestions.map((q) => ({
      question: q.replace("[COMPANY]", displayCompany), // This is the magic line
      category: "Company Fit"
    })));
  }

  // 2. Get Role Questions
  let roleQuestions = null;
  for (const [roleKey, roleData] of Object.entries(questionsDatabase.roles)) {
    if (normalizedRole.includes(roleKey) || roleKey.includes(normalizedRole)) {
      roleQuestions = roleData;
      break;
    }
  }
  roleQuestions = roleQuestions || questionsDatabase.roles.default;

  Object.entries(roleQuestions).forEach(([category, arr]) => {
    questions.push(
      ...arr.map((q) => ({
        question: q,
        category: category.charAt(0).toUpperCase() + category.slice(1),
      }))
    );
  });

  // 3. Add Behavioral Questions
  questions.push(
    ...questionsDatabase.behavioral
      .slice(0, 3)
      .map((q) => ({ question: q, category: "Behavioral" }))
  );

  // 4. Shuffle and Return
  const shuffled = questions.sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count).map((q, index) => ({
    id: index + 1,
    ...q,
    timeLimit: 180,
  }));
};

// Sample answers utility remains same
export const sampleAnswers = {};