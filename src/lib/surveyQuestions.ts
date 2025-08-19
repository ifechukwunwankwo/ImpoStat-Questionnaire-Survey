export interface SurveyQuestion {
  id: number;
  question: string;
  options: string[];
  allowOther?: boolean;
}

export const surveyQuestions: SurveyQuestion[] = [
  {
    id: 1,
    question: "What type of goods do you primarily import?",
    options: [
      "Electronics & Technology",
      "Textiles & Clothing", 
      "Food Products & Beverages",
      "Machinery & Equipment",
      "Raw Materials",
      "Pharmaceuticals & Medical",
      "Automobiles & Parts",
      "Consumer Goods",
      "Other"
    ],
    allowOther: true
  },
  {
    id: 2,
    question: "Which countries do you usually import from?",
    options: [
      "China",
      "United States",
      "Germany", 
      "United Kingdom",
      "India",
      "Turkey",
      "UAE",
      "South Korea",
      "Other"
    ],
    allowOther: true
  },
  {
    id: 3,
    question: "What is your average monthly shipment volume?",
    options: [
      "Less than 1 container",
      "1–5 containers",
      "6–20 containers",
      "21–50 containers",
      "More than 50 containers"
    ]
  },
  {
    id: 4,
    question: "What is your preferred shipping method?",
    options: [
      "Sea freight",
      "Air freight",
      "Land transport",
      "Combination of methods"
    ]
  },
  {
    id: 5,
    question: "What are your average monthly import costs?",
    options: [
      "Less than ₦5 million",
      "₦5–20 million",
      "₦20–50 million",
      "₦50–100 million",
      "More than ₦100 million"
    ]
  },
  {
    id: 6,
    question: "What are your biggest import challenges?",
    options: [
      "Port delays",
      "High customs duties",
      "Foreign exchange scarcity",
      "Documentation issues",
      "Corrupt practices",
      "Poor infrastructure",
      "Multiple taxation",
      "Other"
    ],
    allowOther: true
  },
  {
    id: 7,
    question: "How do you access foreign exchange?",
    options: [
      "Official CBN rate",
      "Parallel market",
      "International money transfer operators",
      "Cryptocurrency",
      "Bank transfers",
      "Other"
    ],
    allowOther: true
  },
  {
    id: 8,
    question: "How would you rate your knowledge of customs processes?",
    options: [
      "Beginner",
      "Intermediate",
      "Advanced",
      "Expert"
    ]
  },
  {
    id: 9,
    question: "How often do you experience late shipments?",
    options: [
      "Never",
      "Rarely (less than 10%)",
      "Sometimes (10–30%)",
      "Often (30–50%)",
      "Very often (more than 50%)"
    ]
  },
  {
    id: 10,
    question: "Does your business experience seasonal demand patterns?",
    options: [
      "No seasonal patterns",
      "Peak during festive seasons",
      "Peak during school periods",
      "Peak during farming seasons",
      "Other seasonal patterns"
    ],
    allowOther: true
  },
  {
    id: 11,
    question: "How often are your goods rejected or damaged?",
    options: [
      "Never",
      "Rarely (less than 5%)",
      "Sometimes (5–15%)",
      "Often (15–25%)",
      "Very often (more than 25%)"
    ]
  },
  {
    id: 12,
    question: "What payment method do you use with suppliers?",
    options: [
      "Letter of Credit (L/C)",
      "Wire transfers",
      "Documentary collections",
      "Open account",
      "Cash in advance",
      "Trade finance",
      "Other"
    ],
    allowOther: true
  },
  {
    id: 13,
    question: "What is your storage capacity?",
    options: [
      "No dedicated storage",
      "Small warehouse (less than 500 sqm)",
      "Medium warehouse (500–2000 sqm)",
      "Large warehouse (more than 2000 sqm)",
      "Multiple warehouses"
    ]
  },
  {
    id: 14,
    question: "How do you predict demand for your products?",
    options: [
      "Past sales data",
      "Market research",
      "Industry reports",
      "Customer feedback",
      "Intuition/experience",
      "No formal method"
    ]
  },
  {
    id: 15,
    question: "Which Nigerian port do you prefer?",
    options: [
      "Apapa Port, Lagos",
      "Tin Can Island Port, Lagos",
      "Port Harcourt Port",
      "Onne Port",
      "Calabar Port",
      "Other"
    ],
    allowOther: true
  },
  {
    id: 16,
    question: "How long do you typically maintain supplier relationships?",
    options: [
      "Less than 1 year",
      "1–3 years",
      "3–5 years",
      "5–10 years",
      "More than 10 years"
    ]
  },
  {
    id: 17,
    question: "What is your level of technology adoption in business?",
    options: [
      "Basic (phone, email only)",
      "Intermediate (basic software, online banking)",
      "Advanced (ERP systems, analytics tools)",
      "Cutting-edge (AI, automation, IoT)"
    ]
  },
  {
    id: 18,
    question: "How do you manage currency risk?",
    options: [
      "No risk management",
      "Fixed exchange rate contracts",
      "Hedging instruments",
      "Multiple currency accounts",
      "Quick inventory turnover",
      "Other strategies"
    ],
    allowOther: true
  },
  {
    id: 19,
    question: "What is your most urgent business problem to solve?",
    options: [
      "Access to foreign exchange",
      "Reducing import costs",
      "Faster customs clearance",
      "Better demand forecasting",
      "Supplier reliability",
      "Inventory management",
      "Other"
    ],
    allowOther: true
  },
  {
    id: 20,
    question: "How interested are you in AI-powered import decision tools like ImpoStat?",
    options: [
      "Very interested",
      "Somewhat interested",
      "Neutral",
      "Not very interested",
      "Not interested at all"
    ]
  }
];