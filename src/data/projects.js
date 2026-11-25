export const projectsData = [
  {
    id: "fitness365",
    title: "Fitness365 — Gym Management System",
    badge: "Commercialized & Sold",
    badgeColor: "emerald",
    category: "Full-Stack & Desktop",
    shortDesc: "End-to-end multi-tenant gym management software built independently and successfully sold to a commercial gym owner.",
    timeline: "2024 – 2025",
    metrics: "100% Commercial Product Sold • 500+ Member Records Managed",
    tags: ["Python", "CustomTkinter", "PostgreSQL", "SQLAlchemy", "Desktop UI", "Payment Tracking"],
    featured: true,
    github: "https://github.com/BhavyNayak",
    liveDemo: null,
    overview: "Fitness365 is a complete, production-grade gym operations and membership management platform developed from scratch to solve real-world daily gym workflow bottlenecks. Built with a responsive CustomTkinter UI backed by a normalized PostgreSQL database, it handles recurring billing, member check-ins, trainer allocation, and automated revenue reporting. The software was independently pitched, deployed, and commercially sold to a local gym.",
    whatIBuilt: [
      "Designed and deployed normalized PostgreSQL database schemas for member records, membership tiers, subscription renewals, and financial logs.",
      "Engineered an intuitive, high-contrast dark-mode desktop interface using CustomTkinter with real-time field validation.",
      "Implemented automated subscription expiration alerts and daily attendance check-in mechanisms.",
      "Developed revenue and cash-flow reporting with dynamic chart visualization and exportable CSV/PDF financial summaries.",
      "Managed client onboarding, database migration, and staff training on-premise."
    ],
    technicalHighlights: [
      "ACID-compliant transactions for member payments and renewal records preventing race conditions.",
      "Local caching and optimized SQL queries ensuring sub-50ms lookup across hundreds of active members.",
      "Zero external runtime dependencies for the end client through standalone frozen binaries."
    ],
    keyLearnings: [
      "Navigated the complete product lifecycle: user discovery, rapid prototyping, contract negotiation, deployment, and customer support.",
      "Understood that operational simplicity and zero-crash reliability trump excessive features for business owners."
    ]
  },
  {
    id: "ai-tax-agent",
    title: "AI US Tax & Financial Document Agent",
    badge: "Production AI System",
    badgeColor: "purple",
    category: "AI & Automation",
    shortDesc: "Autonomous financial intelligence agent automating US tax workflows, ledger entries, and unstructured invoice processing with GPT-4 function calling.",
    timeline: "Apr 2025 – Apr 2026 (Edgesphere Innovation)",
    metrics: "50+ Test Cases Benchmark • 98.5% Accuracy SLA • Sub-2s Pipeline",
    tags: ["Python", "FastAPI", "LangChain", "OpenAI GPT-4", "FAISS", "PostgreSQL", "Celery", "Docker"],
    featured: true,
    github: "https://github.com/BhavyNayak",
    liveDemo: null,
    overview: "An enterprise-grade autonomous AI agent system engineered for Edgesphere Innovation to streamline US corporate tax compliance and accounting workflows. The system ingests disparate financial documents (W-2s, 1099s, expense invoices, receipts), chunks and vectors them via FAISS, and leverages GPT-4 function calling to validate deductions, compute liabilities, and programmatically generate balanced double-entry ledger entries through a secure FastAPI backend.",
    whatIBuilt: [
      "Architected FastAPI microservices with Celery asynchronous workers for long-running document ingestion and vector indexing.",
      "Built multi-step LangChain agent workflows utilizing strict OpenAI JSON Schema function calling to tie LLM reasoning directly into backend database endpoints.",
      "Engineered an end-to-end RAG pipeline: document OCR/chunking → embedding generation → FAISS vector search → contextual injection into GPT-4.",
      "Developed an automated LLM evaluation framework with 50+ benchmark cases to monitor accuracy, hallucination rates, and latency SLAs.",
      "Benchmarked and tested trade-offs between GPT-4, Claude 3.5 Sonnet, and Gemini 1.5 Pro on structured extraction accuracy."
    ],
    technicalHighlights: [
      "Strict Pydantic v2 data validation schemas ensuring 100% type-safe JSON serialization before committing to PostgreSQL.",
      "Hybrid search strategy combining keyword SQL filtering and dense vector similarity.",
      "Containerized with Docker and deployed to AWS EC2 + RDS with automated GitHub Actions CI/CD."
    ],
    keyLearnings: [
      "LLM outputs in financial workflows must be deterministic and backed by rigorous schema enforcement.",
      "Asynchronous message brokering with Celery/Redis is essential to decouple heavy document embedding tasks from client response latency."
    ]
  },
  {
    id: "velocity",
    title: "Velocity — Project & Workflow Platform",
    badge: "Full-Stack Enterprise",
    badgeColor: "blue",
    category: "Full-Stack SaaS",
    shortDesc: "Jira-inspired enterprise project management platform with real-time sprint tracking, interactive Kanban boards, and role-based access control.",
    timeline: "Feb 2026 – Apr 2026",
    metrics: "Full CRUD & Real-Time Sync • RBAC Security • Scalable Microservice APIs",
    tags: ["FastAPI", "React.js", "PostgreSQL", "Tailwind CSS", "JWT Auth", "Docker", "AWS"],
    featured: true,
    github: "https://github.com/BhavyNayak",
    liveDemo: null, // velocity-demo.bhavynayak.in does not resolve yet — restore when deployed
    overview: "Velocity is a full-stack project and sprint orchestration platform engineered to handle complex team hierarchies, cross-project dependencies, and live status synchronization. Features a fluid drag-and-drop Kanban board, sprint burndown metrics, customizable issue workflows, granular role-based permissions (Admin, Project Lead, Contributor), and instant activity notifications.",
    whatIBuilt: [
      "Engineered a modular FastAPI REST API following clean onion architecture with dependency injection and repository patterns.",
      "Built an interactive React frontend with drag-and-drop Kanban state management and optimistic UI updates.",
      "Implemented secure JWT-based stateless authentication with refresh tokens, password hashing (Argon2), and granular permission middleware.",
      "Optimized PostgreSQL queries with composite indexes, foreign key cascades, and eager relationship loading via SQLAlchemy 2.0."
    ],
    technicalHighlights: [
      "Real-time event broadcasting architecture for ticket reassignments and sprint status changes.",
      "Comprehensive test coverage utilizing pytest and FastAPI TestClient with automated mock database fixtures.",
      "Full Docker Compose environment for seamless local development and production orchestration."
    ],
    keyLearnings: [
      "Enterprise software requires deep thought into state consistency between frontend caches and backend persistence.",
      "Database schema indexing strategies make a 10x difference in board query latency as task counts grow."
    ]
  },
  {
    id: "dinelytics",
    title: "Dinelytics — AI Restaurant Analytics",
    badge: "AI + Full-Stack",
    badgeColor: "cyan",
    category: "Full-Stack SaaS",
    shortDesc: "Intelligent restaurant management platform combining point-of-sale telemetry, inventory forecasting, and LLM-powered conversational business intelligence.",
    timeline: "2025",
    metrics: "Real-Time Telemetry • Predictive Inventory • Conversational Querying",
    tags: ["Python", "FastAPI", "React", "PostgreSQL", "OpenAI API", "Chart.js", "Tailwind CSS"],
    featured: true,
    github: "https://github.com/BhavyNayak",
    liveDemo: null,
    overview: "Dinelytics bridges traditional restaurant operational software with modern AI. It captures live table turnover, menu item sales, and stock consumption, giving restaurateurs natural language query access to their business data (e.g., 'Which appetizers had the highest margin drop this weekend and why?').",
    whatIBuilt: [
      "Built dynamic analytical dashboards visualizing revenue velocity, peak hour congestion, and inventory burn rates.",
      "Created an LLM SQL generation agent that safely translates natural language questions into parameterized PostgreSQL analytical queries.",
      "Designed menu profitability matrix (Stars, Plowhorses, Puzzles, Dogs) for algorithmic menu engineering."
    ],
    technicalHighlights: [
      "Read-only database sandboxing with schema validation to prevent destructive SQL generation.",
      "Sub-100ms analytical aggregation queries using PostgreSQL window functions and materialized views."
    ],
    keyLearnings: [
      "Translating non-technical user queries into robust SQL requires strict table schema grounding and few-shot prompt tuning."
    ]
  },
  {
    id: "ppt-engine",
    title: "Automated PowerPoint Generation Engine",
    badge: "Dynamic Layout & Geometry",
    badgeColor: "amber",
    category: "Document Automation",
    shortDesc: "Production presentation automation engine calculating dynamic image scaling, coordinate placement, and visual hierarchy for enterprise decks.",
    timeline: "Enterprise Engineering (PwC Project Experience)",
    metrics: "Zero Coordinate Overlap • Dynamic Aspect Ratio Engine • Enterprise Consistency",
    tags: ["Python", "python-pptx", "Image Processing", "Automation", "Geometry Algorithms", "REST API"],
    featured: true,
    github: "https://github.com/BhavyNayak",
    liveDemo: null,
    overview: "Developed critical scaling and geometry positioning logic for an automated enterprise presentation generation platform. In high-stakes consulting decks, disparate source images, callout boxes, and dynamic text blocks frequently broke pre-fixed slide templates. I engineered algorithmic layout mathematics to preserve aspect ratios, align bounding boxes dynamically, and guarantee brand-compliant typography scale.",
    whatIBuilt: [
      "Developed proportional image scaling algorithms to auto-fit diverse aspect ratios without stretching, cropping distortion, or layout collisions.",
      "Calculated dynamic slide coordinates (X, Y, Width, Height) for variable-length bullet text, metric cards, and multi-column comparison grids.",
      "Engineered layered canvas stacking logic for background watermarks, brand color overlays, and foreground content cards.",
      "Integrated the generation engine into a Python backend microservice exposing instant slide compilation endpoints."
    ],
    technicalHighlights: [
      "Vector-based coordinate transforms supporting standard 16:9 widescreen layouts.",
      "Dynamic collision-detection heuristics that intelligently adjust font sizes and margins when content exceeds threshold boundaries."
    ],
    keyLearnings: [
      "Document generation is an exact engineering challenge: coordinate mathematics and deterministic layout constraints are crucial for enterprise credibility."
    ]
  },
  {
    id: "yolo-vision",
    title: "Real-Time Object Detection & Smart Board",
    badge: "Computer Vision",
    badgeColor: "emerald",
    category: "Computer Vision",
    shortDesc: "High-frame-rate live video stream object detection using YOLO and a touchless interactive virtual whiteboard using MediaPipe hand-tracking.",
    timeline: "Oct 2025 – Dec 2025",
    metrics: "45+ FPS Inference • 21-Point Hand Landmark Tracking • Zero Hardware Sensors",
    tags: ["Python", "OpenCV", "YOLOv8", "MediaPipe", "NumPy", "Real-Time Processing"],
    featured: true,
    github: "https://github.com/BhavyNayak",
    liveDemo: null,
    overview: "A dual computer vision project demonstrating low-latency edge inference. The YOLO system performs multi-class object localization and tracking across live webcam feeds with optimized inference pipelines. The Smart Virtual Board uses Google MediaPipe hand landmark tracking to turn any standard web camera into an air-gesture digital whiteboard supporting freehand drawing, color switching, and shape recognition.",
    whatIBuilt: [
      "Engineered real-time video capture and frame processing pipelines using OpenCV and NumPy array matrix manipulation.",
      "Integrated YOLOv8 model inference with confidence thresholding and non-maximum suppression (NMS) for clean bounding boxes.",
      "Implemented 21 3D-landmark hand gesture recognition to trigger drawing modes (index finger up), erasing (peace sign), and color palettes.",
      "Optimized frame processing pipelines to maintain steady 45+ FPS on standard CPU hardware without GPU acceleration."
    ],
    technicalHighlights: [
      "Algorithmic gesture debounce filters preventing jitter during continuous air-canvas stroke rendering.",
      "Spatial distance calculations between fingertip landmarks for pinch-to-select interaction."
    ],
    keyLearnings: [
      "In real-time computer vision, minimizing per-frame memory allocation in numpy arrays is paramount to prevent CPU thermal throttling and frame drops."
    ]
  }
];

export const projectCategories = [
  "All",
  "AI & Automation",
  "Full-Stack SaaS",
  "Document Automation",
  "Computer Vision"
];
