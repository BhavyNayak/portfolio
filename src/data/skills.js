export const skillsData = [
  {
    category: "Backend Engineering",
    iconName: "Server",
    description: "High-concurrency REST APIs, asynchronous task processing, data modeling, and robust business logic.",
    primary: ["Python", "FastAPI", "PostgreSQL", "Django", "Django REST Framework"],
    all: [
      { name: "Python", level: "Core / Expert", highlighted: true },
      { name: "FastAPI", level: "Production", highlighted: true },
      { name: "PostgreSQL", level: "Production", highlighted: true },
      { name: "Django & DRF", level: "Production", highlighted: true },
      { name: "SQLAlchemy 2.0", level: "Production", highlighted: false },
      { name: "Pydantic v2", level: "Production", highlighted: false },
      { name: "Celery & Redis", level: "Production", highlighted: true },
      { name: "JWT & RBAC Auth", level: "Production", highlighted: false },
      { name: "MySQL & SQLite", level: "Proficient", highlighted: false },
      { name: "RESTful API Design", level: "Expert", highlighted: true }
    ]
  },
  {
    category: "AI, Agents & Vision",
    iconName: "BrainCircuit",
    description: "Connecting LLM reasoning and computer vision pipelines to backend services and structured data stores.",
    primary: ["LangChain", "OpenAI GPT-4", "FAISS / RAG", "YOLOv8", "Computer Vision"],
    all: [
      { name: "LangChain", level: "Production", highlighted: true },
      { name: "OpenAI Function Calling", level: "Production", highlighted: true },
      { name: "Anthropic Claude API", level: "Production", highlighted: false },
      { name: "Google Gemini API", level: "Production", highlighted: false },
      { name: "RAG & FAISS Vectors", level: "Production", highlighted: true },
      { name: "Prompt Engineering", level: "Advanced", highlighted: false },
      { name: "YOLO Object Detection", level: "Advanced", highlighted: true },
      { name: "MediaPipe Tracking", level: "Advanced", highlighted: false },
      { name: "OpenCV & NumPy", level: "Advanced", highlighted: false },
      { name: "Scikit-Learn", level: "Certified", highlighted: false }
    ]
  },
  {
    category: "Frontend & Mobile",
    iconName: "Layout",
    description: "Responsive web applications, component architecture, mobile interfaces, and clean desktop tools.",
    primary: ["React.js", "React Native", "Tailwind CSS", "JavaScript (ES6+)", "CustomTkinter"],
    all: [
      { name: "React.js", level: "Advanced", highlighted: true },
      { name: "React Native", level: "Proficient", highlighted: true },
      { name: "JavaScript (ES6+)", level: "Advanced", highlighted: true },
      { name: "Tailwind CSS", level: "Advanced", highlighted: true },
      { name: "HTML5 & CSS3", level: "Advanced", highlighted: false },
      { name: "CustomTkinter / Desktop", level: "Production", highlighted: true },
      { name: "State Management", level: "Advanced", highlighted: false },
      { name: "Chart.js / Data Viz", level: "Proficient", highlighted: false },
      { name: "Responsive Mobile-First", level: "Advanced", highlighted: false }
    ]
  },
  {
    category: "Cloud, DevOps & Workflows",
    iconName: "CloudCog",
    description: "Containerization, cloud infrastructure, automated CI/CD pipelines, and document generation engines.",
    primary: ["AWS (EC2, S3, RDS)", "Docker", "GitHub Actions", "CI/CD", "PDF / PPT Engines"],
    all: [
      { name: "AWS (EC2, S3, RDS, IAM)", level: "Certified", highlighted: true },
      { name: "AWS Lambda", level: "Proficient", highlighted: false },
      { name: "Docker & Compose", level: "Production", highlighted: true },
      { name: "GitHub Actions CI/CD", level: "Production", highlighted: true },
      { name: "Git & GitHub", level: "Advanced", highlighted: false },
      { name: "Automated PPT Engine", level: "Production (PwC)", highlighted: true },
      { name: "Automated PDF Workflows", level: "Production", highlighted: true },
      { name: "Linux / Bash", level: "Proficient", highlighted: false },
      { name: "Postman & API Testing", level: "Advanced", highlighted: false }
    ]
  }
];
