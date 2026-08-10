export type Experience = {
  role: string;
  company: string;
  period: string;
  place: string;
  signal: string;
  highlights: string[];
  systems: string[];
};

export type Project = {
  name: string;
  theme: string;
  problem: string;
  architecture: string;
  methodology: string;
  result: string;
  stack: string[];
};

export const profile = {
  name: 'Yogesh Jadhav',
  role: 'Senior Data Scientist | AI Solutions Architect',
  location: 'Mumbai, Maharashtra, India',
  phone: '+91 8169252010',
  email: 'yogesh.jadhav@sdbi.in',
  githubLabel: 'github.com/dynamo14324',
  github: 'https://github.com/dynamo14324',
  handle: 'dynamo14324',
  websiteLabel: 'yogeshjadhav.in',
  website: 'https://yogeshjadhav.in',
  linkedinLabel: 'linkedin.com/in/',
  linkedin: 'https://linkedin.com/in/',
  summary:
    'Senior Data Scientist and AI Solutions Architect with 5+ years of experience specializing in advanced predictive modeling, data-driven strategy, autonomous system orchestration, multi-agent AI systems, scalable data engineering, and intelligent analytical solutions.',
  narrative:
    'I design intelligent systems that convert raw operational data into reliable predictions, autonomous workflows, analytical engines, and decision-ready intelligence.',
} as const;

export const valuePillars = [
  {
    label: 'Predictive intelligence',
    copy: 'Anomaly detection, LSTM autoencoders, ensemble modeling, regression, time-series analysis, and statistical optimization.',
  },
  {
    label: 'Agentic AI systems',
    copy: 'Scout–Architect–Executor workflows, mirrored Docker sandboxes, prompt engineering, LLM orchestration, and unstructured data reasoning.',
  },
  {
    label: 'Data execution layer',
    copy: 'Azure Data Factory, SQL telemetry pipelines, ETL architecture, Spark-oriented thinking, dashboard systems, and automated workflows.',
  },
] as const;

export const experience: Experience[] = [
  {
    role: 'FLEX Expert (Senior Data Scientist & AI Lead)',
    company: 'D’Amico Ship Ishima India Private Limited',
    period: 'Apr 2023 – Present',
    place: 'Mumbai, India',
    signal: 'Maritime intelligence, autonomous analysis, fleet telemetry, and AI architecture.',
    highlights: [
      'Engineered anomaly detection frameworks using Isolation Forests and LSTM-based autoencoders for vessel telemetry, identifying sensor drift and operational risks with high precision.',
      'Designed and integrated multi-agent LLM workflows utilizing Scout–Architect–Executor patterns within mirrored Docker sandboxes for automated vessel report interpretation.',
      'Developed modular Python backtesting engines for maritime operational optimization, applying advanced statistical optimization to fuel consumption and route efficiency.',
      'Deployed Azure Data Factory and SQL pipelines to process telemetry from a large-scale vessel fleet and establish a scalable foundation for real-time data execution.',
      'Advised senior leadership and key stakeholders on data strategy and architectural guidance, translating maritime business logic into high-impact AI solutions.',
    ],
    systems: ['Isolation Forest', 'LSTM Autoencoders', 'Multi-Agent LLMs', 'Docker Sandboxes', 'Azure Data Factory', 'SQL Telemetry'],
  },
  {
    role: 'Data Analyst (Advanced Analytics)',
    company: 'eClerx Service Ltd.',
    period: 'Jan 2022 – Apr 2023',
    place: 'Mumbai, India',
    signal: 'Retail analytics, OCR automation, BI decision layers, and operational optimization.',
    highlights: [
      'Leveraged SQL and Python to analyze 700k+ rows of retail data using iterative feature engineering and ensemble modeling to optimize Fortune 500 supply chain drivers.',
      'Built high-performance OCR pipelines using OpenCV and Tesseract to automate extraction from complex manufacturing document streams.',
      'Designed interactive Power BI dashboards that enabled operational KPI tracking and faster executive decision-making for stakeholders.',
      'Reduced operational turnaround by 60% through advanced automation using Playwright for web scraping and custom Python workflow orchestration.',
    ],
    systems: ['700k+ Retail Records', 'OpenCV', 'Tesseract OCR', 'Power BI', 'Playwright', 'Python Automation'],
  },
  {
    role: 'Senior Executive Data Analyst',
    company: 'Signet Industries Limited',
    period: 'Mar 2021 – Aug 2021',
    place: 'Indore, India',
    signal: 'Production analytics, time-series diagnosis, and Google Workspace automation.',
    highlights: [
      'Applied advanced regression and time-series analysis to identify production bottlenecks, driving a 15% improvement in operational throughput.',
      'Engineered Python extraction tools using Google Workspace APIs, reducing cross-functional data-entry errors by 35% and improving data integrity.',
    ],
    systems: ['Regression', 'Time-Series', 'Google Workspace APIs', 'Python Extraction', 'Data Integrity'],
  },
  {
    role: 'Data Science Intern',
    company: 'Cloud Counselage Pvt. Ltd.',
    period: 'Mar 2020 – Aug 2020',
    place: 'Mumbai, India',
    signal: 'EDA, preprocessing, and model-readiness foundations.',
    highlights: ['Supported exploratory data analysis and preprocessing for digital transformation projects with a focus on predictive model readiness.'],
    systems: ['EDA', 'Preprocessing', 'Predictive Readiness'],
  },
  {
    role: 'Business Analyst (Foundational Analytics)',
    company: 'Plaub Enterprises',
    period: 'Jul 2018 – Dec 2020',
    place: 'Mumbai, India',
    signal: 'Customer insight analytics, sales reporting, and KPI foundations.',
    highlights: ['Developed customer insight analytics and sales reporting frameworks, establishing a foundation in business intelligence and KPI tracking.'],
    systems: ['Business Intelligence', 'Sales Reporting', 'KPI Tracking'],
  },
];

export const skills = [
  { cluster: 'Programming & Analytics', orbit: 'Modeling Core', items: ['Python', 'SQL', 'Pandas', 'NumPy', 'Scikit-learn', 'TensorFlow'] },
  { cluster: 'AI & Machine Learning', orbit: 'Intelligence Layer', items: ['Predictive Modeling', 'LLMs', 'Prompt Engineering', 'Multi-Agent AI', 'Feature Engineering', 'OpenCV', 'Tesseract OCR'] },
  { cluster: 'Data Engineering', orbit: 'Execution Layer', items: ['Azure Data Factory', 'ETL Pipelines', 'Spark', 'Docker', 'Playwright', 'Git'] },
  { cluster: 'Business Intelligence', orbit: 'Decision Layer', items: ['Power BI', 'Tableau', 'Data Visualization', 'Dashboard Development'] },
] as const;

export const projects: Project[] = [
  {
    name: 'Advanced Analytical Engine',
    theme: 'Statistical optimization and momentum intelligence',
    problem: 'Complex analytical signals need to become modular, inspectable, and repeatable decision systems.',
    architecture: 'A Python-based analytical engine composed as reusable modules for statistical optimization, momentum analysis, and data execution.',
    methodology: 'Feature preparation, signal decomposition, optimization routines, and evaluation loops designed for rigorous analytical iteration.',
    result: 'Demonstrates mathematical modeling discipline, production-oriented Python architecture, and decision-system thinking.',
    stack: ['Python', 'Statistical Optimization', 'Momentum Analysis', 'Modular Architecture'],
  },
  {
    name: 'Multi-Agent AI Blueprint',
    theme: 'Autonomous problem solving with controlled execution',
    problem: 'Unstructured analytical problems require agentic planning without sacrificing traceability or execution control.',
    architecture: 'Scout–Architect–Executor agents operating through mirrored Docker sandboxes for isolated interpretation and execution.',
    methodology: 'Role-separated LLM orchestration, prompt patterns, sandbox mirroring, task decomposition, and structured synthesis.',
    result: 'Shows practical AI solution architecture for autonomous workflows, complex document interpretation, and reliable system orchestration.',
    stack: ['LLMs', 'Prompt Engineering', 'Docker', 'Multi-Agent AI', 'Sandboxed Execution'],
  },
  {
    name: 'NLP-Based Security Framework',
    theme: 'Real-time text intelligence for security detection',
    problem: 'Security-relevant language patterns require fast, high-performance classification across evolving text streams.',
    architecture: 'A text-classification framework using Hugging Face transformers and ensemble methods for detection workflows.',
    methodology: 'Transformer embeddings, model comparison, ensemble voting, validation loops, and real-time inference-oriented design.',
    result: 'Applies modern NLP and ensemble thinking to security classification without overstating unpublished metrics.',
    stack: ['Hugging Face', 'NLP', 'Transformers', 'Ensemble Methods', 'Text Classification'],
  },
  {
    name: 'Azure Fleet Analytics Pipeline',
    theme: 'High-frequency vessel telemetry into operational intelligence',
    problem: 'Fleet telemetry must be processed reliably for real-time compliance, monitoring, and algorithmic decision support.',
    architecture: 'Azure Data Factory and SQL-based ETL pipeline for high-frequency vessel telemetry ingestion, transformation, and monitoring.',
    methodology: 'Telemetry modeling, ETL orchestration, SQL execution layers, data quality checks, and dashboard-ready outputs.',
    result: 'Connects maritime data streams to environmental compliance and operational monitoring foundations.',
    stack: ['Azure Data Factory', 'SQL', 'ETL', 'Telemetry', 'Real-Time Analytics'],
  },
];

export const achievements = [
  'AIR 15 in AICE-JRF/SRF (Ph.D.) entrance examination in Computer Applications',
  'Active Kaggle participant with experience in ensemble modeling and cross-validation strategies',
  'Author of “Basics of Python: Tutorial” on Amazon Kindle',
  'Published 4 research papers on Cyber Crime and AI',
  'AWS Certified',
  'Software Engineer certification from HackerRank',
  'RPA Program from University of Toronto',
] as const;

export const education = [
  {
    school: 'University of Mumbai',
    degree: 'Master of Science (M.Sc.) in Data Science and Big Data Analytics',
    period: '2019 – 2021',
    place: 'Mumbai, India',
    focus: 'Advanced Statistical Modeling, Algorithmic Design, and Big Data Technologies',
  },
  {
    school: 'University of Mumbai',
    degree: 'Bachelor of Science (B.Sc.) in Information Technology',
    period: '2016 – 2019',
    place: 'Mumbai, India',
    focus: 'Information Technology foundations for software, systems, and analytics',
  },
] as const;
