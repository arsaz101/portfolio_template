export const portfolioData = {
  // Personal Information
  personal: {
    name: "Asfandyar",
    title: "Software Engineer and Data Scientist",
    email: "asfandyar@email.com",
    phone: "+1 (555) 123-4567",
    location: "Nuremberg, Germany",
    github: "https://github.com/AsfandYar98",
    linkedin: "https://www.linkedin.com/in/asfand-yar-ahmad-khan",
    description:
      "Data Scientist and Software Engineer with 3+ years of experience across machine learning, backend development, and MLOps. Skilled in designing scalable APIs, deploying ML models in cloud-native environments such as Kubernetes, Docker, and Google Cloud Platform, and building robust data pipelines. Strong command of Python, Java, Spring Boot, and ML frameworks including PyTorch and TensorFlow. Experienced in time series forecasting, model tracking with MLflow, and full SDLC delivery.",
  },

  // About Section
  about: {
    paragraphs: [
      "Data Scientist and Software Engineer with 3+ years of experience across machine learning, backend development, and MLOps.",
      "Skilled in designing scalable APIs, deploying ML models in cloud-native environments such as Kubernetes, Docker, and Google Cloud Platform, and building robust data pipelines",
      "Strong command of Python, Java, Spring Boot, and ML frameworks including PyTorch and TensorFlow. Experienced in time series forecasting, model tracking with MLflow, and full SDLC delivery.",
    ],
    stats: [
      { number: "3+", label: "Years Experience" },
      { number: "30+", label: "Projects Completed" },
      { number: "20+", label: "Happy Clients" },
    ],
  },

  // Skills Section
  skills: {
    categories: [
      {
        name: "Programming & Scripting",
        skills: [
          "Python",
          "Java",
          "Kotlin",
          "TypeScript/JavaScript",
          "SQL",
          "Bash",
          "FastAPI",
          "Django",
          "Spring Boot",
        ],
      },
      {
        name: "Machine Learning & AI",
        skills: [
          "PyTorch",
          "TensorFlow",
          "Computer Vision",
          "Time Series Forecasting",
          "Data Augmentation",
          "Model Evaluation",
          "Class Imbalance Handling",
          "Drift Detection",
          "Synthetic Data Generation",
        ],
      },
      {
        name: "MLOps & Data Engineering",
        skills: [
          "Apache Airflow",
          "MLflow",
          "Triton Inference Server",
          "Feast",
          "Kafka",
          "ETL Pipelines",
          "CI/CD for ML",
          "Data Lakes",
          "Feature Stores",
        ],
      },
      {
        name: "Backend & Microservices",
        skills: [
          "RESTful APIs",
          "WebSockets/SSE",
          "OIDC/OAuth 2.0",
          "gRPC",
          "API Gateway",
          "Microservices",
          "Database-per-service",
          "Idempotency",
          "CDN Integration",
        ],
      },
      {
        name: "Databases & Storage",
        skills: [
          "PostgreSQL",
          "Redis",
          "Elasticsearch",
          "Object Storage (S3)",
          "KMS Encryption",
          "Data Partitioning",
          "High Availability",
          "Point-in-Time Recovery",
        ],
      },
      {
        name: "Cloud & DevOps",
        skills: [
          "Kubernetes",
          "Docker",
          "GitHub Actions",
          "VPC Networking",
          "IAM",
          "Secrets Manager",
          "Container Registry",
          "TLS Termination",
          "Auto-scaling",
        ],
      },
      {
        name: "Observability & Monitoring",
        skills: [
          "Prometheus",
          "Grafana",
          "ELK Stack",
          "OpenTelemetry",
          "SLO Monitoring",
          "Business KPI Dashboards",
          "Alert Management",
          "Distributed Tracing",
          "Log Aggregation",
        ],
      },
      {
        name: "Security & Compliance",
        skills: [
          "TLS 1.2+",
          "KMS Encryption",
          "OAuth2.0/RBAC",
          "WAF",
          "DDoS Protection",
          "GDPR Compliance",
          "Audit Logging",
          "Data Residency",
          "OWASP Protection",
        ],
      },
      {
        name: "Collaboration & Workflow",
        skills: [
          "Agile/Scrum",
          "Human-in-the-loop",
          "Domain Expert Review",
          "Distributed Training",
          "Benchmarking",
          "Annotation Pipelines",
          "Approval Workflows",
          "Backtesting",
          "Team Collaboration",
        ],
      },
    ],
  },

  // Experience Section
  experience: [
    {
      title: "AI Engineer",
      company: "Körber Supply Chain Logistics GmbH",
      period: "2025 - Present",
      achievements: [
        "Built synthetic data pipeline using ControlNet inpainting to expand rare damage examples, improving dataset diversity by 40%",
        "Applied focal loss and balanced sampling to address severe class imbalance, reducing false negatives in production",
        "Engineered GPU autoscaling inference service on Kubernetes achieving p99 latency ≤ 300ms at warehouse scale",
        "Automated model training and deployment with Airflow, MLflow, and canary rollouts with auto-rollback",
        "Deployed metrics & drift monitoring to ensure real-time model performance and trigger proactive retraining",
        "Secured end-to-end system with API Gateway, WAF, IAM, VPC isolation, and KMS encryption",
      ],
    },
    {
      title: "Software Engineer",
      company: "Körber Supply Chain Logistics GmbH",
      period: "2023 - 2025",
      achievements: [
        "Built logistics simulation platform with Angular SPA + Java Spring Boot deploying Kubernetes Job-based simulations",
        "Implemented secure API layer with API Gateway, WAF, OIDC, TLS, RBAC, and KMS-backed secrets",
        "Designed real-time feedback loop with WebSocket/SSE achieving sub-second responsiveness",
        "Optimized database scaling with batched writes, partitioning, and PostgreSQL read replicas",
        "Delivered observability stack with Prometheus + Grafana and PostgreSQL replicas for business KPIs",
        "Automated CI/CD pipeline with GitHub Actions + Helm, progressive canary rollouts with auto-rollback",
        "Ensured horizontal scalability with stateless Orchestrator, HPA autoscaling, and FIFO run scheduler",
      ],
    },
    {
      title: "Software Engineer",
      company: "Exper Labs",
      period: "2020 - 2022",
      achievements: [
        "Developed polyglot microservices platform with Rails BFF + Spring Boot services orchestrated via Kubernetes",
        "Implemented secure API gateway with WAF, OIDC/OAuth2.0, JWT validation, rate-limiting, and IAM",
        "Designed low-latency search pipeline with Elasticsearch cutting query latency to P95 ≤ 150ms",
        "Optimized write path with Redis-based rate limiting and idempotency keys ensuring reliable transactions",
        "Delivered real-time observability stack with Prometheus, Grafana, OpenTelemetry, and Cloud Logging",
        "Automated CI/CD deployments with progressive rollouts and auto-rollback achieving 99.9% uptime",
        "Tuned Elasticsearch for optimal relevance, throughput, and deep paging performance",
      ],
    },
  ],

  // Projects Section
  projects: [
    {
      title: "E-Commerce Platform",
      description:
        "A full-stack e-commerce solution with payment integration, inventory management, and admin dashboard.",
      technologies: ["React", "Node.js", "MongoDB", "Stripe"],
      github: "https://github.com/asfandyar/ecommerce-platform",
      liveDemo: "https://ecommerce-demo.asfandyar.com",
    },
    {
      title: "Task Management App",
      description:
        "A collaborative task management application with real-time updates, team collaboration, and progress tracking.",
      technologies: ["Vue.js", "Express.js", "Socket.io", "PostgreSQL"],
      github: "https://github.com/asfandyar/task-manager",
      liveDemo: "https://task-manager.asfandyar.com",
    },
    {
      title: "Weather Dashboard",
      description:
        "A weather application with location-based forecasts, interactive maps, and historical data visualization.",
      technologies: ["React", "TypeScript", "Chart.js", "OpenWeather API"],
      github: "https://github.com/asfandyar/weather-dashboard",
      liveDemo: "https://weather.asfandyar.com",
    },
  ],

  // Contact Section
  contact: {
    title: "Let's work together!",
    description:
      "I'm always interested in new opportunities and exciting projects. Feel free to reach out if you'd like to collaborate or just want to say hello.",
    formPlaceholders: {
      name: "Your Name",
      email: "Your Email",
      subject: "Subject",
      message: "Your Message",
    },
  },

  // Navigation
  navigation: [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
  ],

  // Hero Section
  hero: {
    greeting: "Hi, I'm",
    name: "Asfandyar",
    title: "Software Engineer and Data Scientist",
    description:
      "Data Scientist and Software Engineer with 3+ years of experience across machine learning, backend development, and MLOps. Skilled in designing scalable APIs, deploying ML models in cloud-native environments such as Kubernetes, Docker, and Google Cloud Platform, and building robust data pipelines.",
    buttons: [
      { text: "View My Work", action: "projects" },
      { text: "Get In Touch", action: "contact" },
    ],
  },
};
