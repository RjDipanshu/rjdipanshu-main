export const personalInfo = {
  name: "Dipanshu Raj",
  title: "Full-Stack Developer | Software Engineer | AI Enthusiast",
  tagline: "Building intelligent, scalable software solutions",
  email: "dipanshuraj0708@gmail.com",
  phone: "+91 8092870903",
  github: "https://github.com/RjDipanshu",
  linkedin: "https://linkedin.com/in/dipanshu-raj-1398572bb",
  resumeUrl: "/Dipanshu_Raj_Resume.pdf",
};

export const aboutContent = {
  summary: `Computer Science and Engineering undergraduate with a passion for building intelligent, user-centric applications. I specialize in full-stack development with expertise in Java, Python, Flutter, and Machine Learning.`,
  details: `My approach combines clean code architecture with scalable design patterns. I've built AI-powered applications including sign language recognition systems, generative AI chatbots, and real-time tracking solutions. I believe in continuous learning and staying at the forefront of technology.`,
  highlights: [
    "Engineering mindset focused on problem-solving",
    "Clean, maintainable code architecture",
    "Experience with AI/ML and Generative AI",
    "Strong foundation in data structures & algorithms",
  ],
  education: {
    degree: "Bachelor of Technology in Computer Science & IT",
    institution: "Rajiv Gandhi Proudyogiki Vishwavidyalaya (RGPV), Bhopal",
    period: "Aug 2022 – 2026 (Expected)",
    cgpa: "7.18",
  },
};

export const skills = {
  "Programming Languages": ["Java", "Python", "Dart", "SQL"],
  "Frontend Technologies": ["Flutter", "React", "HTML/CSS", "Streamlit"],
  "Backend & Databases": ["MySQL", "REST APIs", "Firebase"],
  "AI & Machine Learning": [
    "Machine Learning",
    "LSTM Networks",
    "Transformers",
    "Generative AI",
    "Computer Vision",
    "LangChain",
    "MediaPipe",
  ],
  "Cloud & DevOps": ["AWS (Certified Developer Associate)", "Git", "GitHub", "Google Colab"],
  "Tools & Platforms": ["VS Code", "Android Studio", "Jupyter Notebooks"],
};

export const projects = [
  {
    id: 1,
    title: "AI-Based Sign Language Recognition System",
    problem: "Communication barriers for hearing-impaired individuals limit accessibility and inclusion.",
    solution: "Built an AI-powered system using MediaPipe for keypoint extraction and LSTM models for gesture sequence prediction.",
    outcome: "Improved accessibility by enabling real-time sign language translation to text.",
    technologies: ["Python", "MediaPipe", "LSTM", "Transformers", "Machine Learning"],
    challenges: [
      "Implemented machine learning pipelines for accurate gesture classification",
      "Optimized model for real-time performance",
    ],
    github: "https://github.com/RjDipanshu",
    featured: true,
  },
  {
    id: 2,
    title: "Generative AI Chatbot",
    problem: "Users need intelligent, context-aware conversational interfaces for information retrieval.",
    solution: "Developed a chatbot using LangChain and generative AI models for natural language understanding.",
    outcome: "Created an intuitive conversational experience with accurate, contextual responses.",
    technologies: ["Python", "LangChain", "Generative AI", "Streamlit"],
    challenges: [
      "Integrated LLM APIs for intelligent responses",
      "Implemented conversation memory and context management",
    ],
    github: "https://github.com/RjDipanshu",
    featured: true,
  },
  {
    id: 3,
    title: "News Summarizer with AI",
    problem: "Information overload makes it difficult to stay updated with news efficiently.",
    solution: "Built an AI-powered news summarizer using generative AI to condense articles into key insights.",
    outcome: "Reduced reading time by 70% while maintaining information accuracy.",
    technologies: ["Python", "Generative AI", "NLP", "Streamlit"],
    challenges: [
      "Implemented extractive and abstractive summarization techniques",
      "Optimized for accuracy and readability",
    ],
    github: "https://github.com/RjDipanshu",
    featured: true,
  },
  {
    id: 4,
    title: "Train Tracking Website",
    problem: "Passengers need real-time train location and status information for better travel planning.",
    solution: "Developed a web application for live train tracking with real-time updates and schedule information.",
    outcome: "Provided users with accurate tracking and improved travel experience.",
    technologies: ["React", "APIs", "JavaScript", "CSS"],
    challenges: [
      "Integrated real-time data APIs",
      "Built responsive UI for mobile and desktop",
    ],
    github: "https://github.com/RjDipanshu",
    featured: true,
  },
  {
    id: 5,
    title: "E-Commerce Mobile Application",
    problem: "Businesses need mobile-first shopping experiences with seamless user journeys.",
    solution: "Developed a Flutter-based e-commerce app with authentication, product listings, and optimized UI.",
    outcome: "Achieved 20% faster page load times through UI optimization.",
    technologies: ["Flutter", "Dart", "Firebase"],
    challenges: [
      "Implemented user authentication flow",
      "Optimized real-time data handling for performance",
    ],
    github: "https://github.com/RjDipanshu",
    featured: false,
  },
];

export const experience = [
  {
    title: "Operations Training",
    company: "Five Splash Infotech Pvt. Ltd.",
    period: "Dec 2022 – Jan 2023",
    description: "Completed 60 hours of training focused on operational workflows and functional concepts.",
    highlights: [
      "Gained exposure to real-world business operations",
      "Demonstrated strong enthusiasm for learning organizational processes",
    ],
  },
];

export const certifications = [
  {
    name: "AWS Certified Developer - Associate",
    issuer: "Infosys (AWS Curriculum)",
    date: "June 2025",
    type: "Cloud",
    certificateUrl: "/certificates/aws-developer.pdf",
  },
  {
    name: "Cloud Computing",
    issuer: "NPTEL - IIT Kharagpur",
    date: "Jan-Apr 2025",
    score: "70%",
    type: "Cloud",
    certificateUrl: "/certificates/cloud-computing-nptel.pdf",
  },
  {
    name: "Database Management System",
    issuer: "NPTEL - IIT Kharagpur",
    date: "Jan-Mar 2025",
    score: "53%",
    type: "Database",
    certificateUrl: "/certificates/dbms-nptel.pdf",
  },
  {
    name: "McKinsey Forward Program",
    issuer: "McKinsey.org",
    date: "Dec 2025",
    type: "Professional Development",
    certificateUrl: "/certificates/mckinsey-forward.pdf",
  },
  {
    name: "Generative AI",
    issuer: "SAGE Summer School",
    date: "May 2025",
    type: "AI",
    certificateUrl: "/certificates/generative-ai-sage.jpeg",
  },
];
