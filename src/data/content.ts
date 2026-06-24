/**
 * SINGLE SOURCE OF TRUTH
 * -----------------------------------------------------------------------------
 * All site content is authored here so copy can be updated in one place.
 * Derived (priority order) from: Resume > GitHub > LinkedIn > Tableau.
 */

export const profile = {
  name: "Tarun Sai Reddy Kummetha",
  shortName: "Tarun Kummetha",
  initials: "TK",
  title:
    "Data Scientist | Machine Learning · Generative AI · Forecasting · Analytics Engineering",
  location: "New York, NY",
  email: "kummetha11@gmail.com",
  phone: "+1 (502) 388-0610",
  experienceYears: "5+",
  resumePath: "/Kummetha_Tarun_Resume.pdf",
  // Hero value proposition (avoids "Hi, I'm Tarun")
  valueProp:
    "I build machine learning and AI systems that catch fraud, forecast demand, and help teams make faster, better-informed decisions.",
  positioning:
    "Building machine learning, Generative AI, and forecasting systems that make it to production.",
  domains: ["Finance", "Healthcare", "Enterprise"],
  links: {
    github: "https://github.com/Tarun110",
    linkedin: "https://www.linkedin.com/in/tarun-sai-reddy-k-3182b2237",
    tableau:
      "https://public.tableau.com/app/profile/tarun.sai.reddy.kummetha",
    leetcode: "https://leetcode.com/u/Tarunnreddy/",
    hackerrank: "https://www.hackerrank.com/profile/tarunn10_sai05",
    email: "mailto:kummetha11@gmail.com",
  },
};

/** Proof-at-a-glance metrics shown in the hero. */
export const heroStats: { value: string; label: string }[] = [
  { value: "5+", label: "Years in Data Science & AI" },
  { value: "10M+", label: "Records modeled in production" },
  { value: "3", label: "Regulated industries delivered" },
];

export const about = {
  lead: "I build data products that hold up in production, not just in a notebook.",
  paragraphs: [
    "I started out as a data analyst, turning millions of rows into forecasts and dashboards people used to make real calls. That's where I learned the part most models get wrong: the math matters far less than whether anyone trusts the output enough to act on it.",
    "These days, at Citi, I work on machine learning and Generative AI for financial crime and risk. That means fraud and anomaly detection on tens of millions of transactions, scoring APIs that can explain why they flagged something for an audit, and a RAG assistant that pulls the right policy in front of an analyst at the moment they need it.",
    "Before that, I spent time in healthcare at Anthem and in enterprise analytics, and I've owned the whole chain end to end: the ETL and data engineering, the forecasting models, the monitoring and retraining once things are live, and the dashboards leaders check on Monday morning.",
  ],
  why: "Honestly, the part I care about most is when the work leaves the notebook: when an analyst trusts a fraud flag, or a team plans around a forecast, enough to actually act on it.",
  highlights: [
    {
      title: "Machine Learning & Data Analysis",
      copy: "Designing models that improve forecasting, risk management, and operational decision-making.",
    },
    {
      title: "Generative AI & RAG Systems",
      copy: "Building AI assistants and knowledge systems that surface insights from complex information.",
    },
    {
      title: "Analytics Engineering",
      copy: "Creating scalable data models, KPI frameworks, and reporting systems used by business leaders.",
    },
    {
      title: "Forecasting & Data Products",
      copy: "Time-series demand and capacity forecasting that reduces error and over-allocation cost, delivering solutions from data engineering to production deployment.",
    },
  ],
};

export type Experience = {
  company: string;
  role: string;
  location: string;
  period: string;
  summary: string;
  achievements: string[];
  tech: string[];
};

export const experiences: Experience[] = [
  {
    company: "Citi",
    role: "Data Scientist",
    location: "New York, NY",
    period: "Feb 2025 – Present",
    summary:
      "Building ML and Generative AI systems for financial crime, risk, and compliance at enterprise scale.",
    achievements: [
      "Raised transaction anomaly-detection accuracy 25% with an XGBoost + Random Forest ensemble trained on 10M+ records.",
      "Cut model retraining cycle time 35% by automating feature engineering, drift detection, and retraining triggers via MLflow, holding performance within 2% of baseline for 6 months.",
      "Reduced manual compliance review effort 40% with containerized real-time scoring APIs (Flask + Docker) and SHAP explainability reports meeting audit transparency requirements.",
      "Accelerated risk reviews 20% with a RAG assistant (LangChain + OpenAI + ChromaDB) surfacing regulatory policy context in real time.",
      "Cut false-positive escalations 18% across 6 Agile sprints by translating regulatory controls into AI-driven risk monitors.",
    ],
    tech: [
      "XGBoost",
      "Random Forest",
      "MLflow",
      "Flask",
      "Docker",
      "SHAP",
      "LangChain",
      "OpenAI",
      "ChromaDB",
      "Python",
      "SQL",
    ],
  },
  {
    company: "Anthem, Inc.",
    role: "Data Scientist",
    location: "Indianapolis, IN",
    period: "May 2024 – Nov 2024",
    summary:
      "Forecasting and data engineering for HIPAA-regulated healthcare analytics and reporting.",
    achievements: [
      "Eliminated 40% of data-availability lag by engineering automated ETL pipelines (Python, SQL, AWS S3) ingesting 5M+ patient, claims, and clinical records.",
      "Improved hospital capacity forecast accuracy 20% with time-series admission models, reducing over-allocation costs 15%.",
      "Reduced operational treatment costs 10% via a claims anomaly-detection model flagging duplicate procedures and billing inconsistencies.",
      "Improved regulatory report generation 35% by optimizing SQL performance against HIPAA audit-grade quality thresholds.",
      "Cut dashboard delivery time 25% with standardized Tableau KPI templates for clinical operations teams.",
    ],
    tech: [
      "Python",
      "SQL",
      "AWS S3",
      "Time-Series Forecasting",
      "Anomaly Detection",
      "Tableau",
      "ETL",
    ],
  },
  {
    company: "Magna Infotech",
    role: "Data Analyst",
    location: "Bengaluru, IN",
    period: "Nov 2020 – Jul 2023",
    summary:
      "Forecasting, experimentation, and BI automation driving inventory, pricing, and marketing decisions.",
    achievements: [
      "Boosted sales-forecasting accuracy 15% by analyzing 1M+ transaction records in SQL to surface purchasing-trend signals across 3 business units.",
      "Saved 12+ hours of manual reporting per week with 10+ interactive Power BI dashboards (DAX, Power Query).",
      "Lowered customer-acquisition cost 10% using A/B testing and hypothesis testing in Python to segment behavior.",
      "Cut pricing-strategy turnaround 5 days by designing star-schema data models and an automated competitor web-scraping pipeline.",
    ],
    tech: [
      "SQL",
      "Power BI",
      "DAX",
      "Power Query",
      "Python",
      "A/B Testing",
      "Star Schema",
      "Web Scraping",
    ],
  },
];

export type Project = {
  name: string;
  category: string;
  problem: string;
  approach: string;
  outcome: string;
  value: string;
  tech: string[];
  github: string;
  demo?: string;
  featured?: boolean;
};

export const projects: Project[] = [
  {
    name: "Financial Document RAG Agent",
    category: "Generative AI · RAG",
    problem:
      "Analysts lose hours hunting for answers buried across hundreds of dense financial documents.",
    approach:
      "Built a Retrieval-Augmented Generation system over 500+ financial documents using FAISS vector search, Hugging Face embeddings, Docling parsing, and a Groq-served LLM, wrapped in a Gradio app.",
    outcome:
      "Hit 88% top-3 retrieval precision and runs as a live, queryable app on Hugging Face Spaces.",
    value:
      "Get a sourced answer out of hundreds of filings in seconds, instead of scrolling through PDFs.",
    tech: ["LangChain", "FAISS", "Hugging Face", "Groq", "Docling", "Gradio", "Python"],
    github: "https://github.com/Tarun110/Financial-Document-RAG-Agent",
    featured: true,
  },
  {
    name: "CryptoPulse AI Agent",
    category: "Agentic AI · LLM",
    problem:
      "Crypto market research is fragmented across news, prices, and signals, and slow to synthesize manually.",
    approach:
      "Engineered a multi-agent research system with CrewAI orchestrating Groq LLMs, Exa Search, and Alpha Vantage to run news analysis, price analysis, and automated report generation.",
    outcome:
      "Turns a single prompt into a full market-research brief, with the agents handling the busywork.",
    value:
      "Pulls news, prices, and signals into one place so the research doesn't mean juggling ten tabs.",
    tech: ["CrewAI", "Groq", "Exa Search", "Alpha Vantage", "LLM Agents", "Python"],
    github: "https://github.com/Tarun110/CryptoPulse-AI-Agent",
    featured: true,
  },
  {
    name: "TimeSeries Energy Lab · ARIMA, XGBoost & LSTM",
    category: "Forecasting · Deep Learning",
    problem:
      "Single-model energy demand forecasts miss seasonal and non-linear demand dynamics.",
    approach:
      "Built a comparative forecasting framework benchmarking ARIMA, XGBoost, and LSTM with temporal feature engineering and ensemble modeling.",
    outcome:
      "Cut forecast error 21% versus a single-model baseline.",
    value:
      "A clear read on when a simple model is enough and when deep learning actually earns its place.",
    tech: ["Python", "TensorFlow", "XGBoost", "ARIMA", "LSTM", "Feature Engineering"],
    github:
      "https://github.com/Tarun110/TimeSeries-Energy-Lab-Comparative-Analysis-of-ARIMA-XGBoost-and-LSTM-Models",
    featured: true,
  },
  {
    name: "Scalable Churn Prediction with PySpark",
    category: "Machine Learning · Big Data",
    problem:
      "Customer-churn models struggle to scale to large datasets within reasonable runtimes.",
    approach:
      "Implemented a distributed churn-prediction pipeline on PySpark MLlib, covering large-scale feature engineering, model training, and evaluation across a Spark cluster.",
    outcome:
      "Trains and scores on data far too big for a single machine.",
    value:
      "Spot at-risk customers early enough for retention teams to actually do something about it.",
    tech: ["PySpark", "Spark MLlib", "Python", "Distributed Computing", "Feature Engineering"],
    github: "https://github.com/Tarun110/Scalable-Churn-Prediction-Using-PySpark",
    featured: true,
  },
  {
    name: "Uber Data Analytics · Cloud ETL on GCP",
    category: "Data Engineering · Cloud",
    problem:
      "Raw, high-volume Uber trip data is hard to store, transform, and analyze for business insight.",
    approach:
      "Built a cloud-native data pipeline that ingests Uber trip data through automated ETL, models and warehouses it in Google BigQuery, and surfaces insight through an interactive dashboard.",
    outcome:
      "Runs the whole flow on its own, from raw trip files to a modeled BigQuery dataset and dashboard.",
    value:
      "The kind of hands-off pipeline a real data team leans on, rather than a one-off notebook.",
    tech: ["Python", "GCP", "BigQuery", "ETL Pipelines", "Data Modeling", "Looker Studio"],
    github: "https://github.com/Tarun110/Uber-data-analytics",
    featured: true,
  },
  {
    name: "E-commerce Funnel Analysis",
    category: "Analytics · Experimentation",
    problem:
      "Revenue leaks where customers silently drop off in the purchase funnel.",
    approach:
      "Built a funnel analysis in Python and SQL to quantify conversion rates, drop-off points, and checkout-abandonment patterns.",
    outcome:
      "Pinpointed exactly where shoppers drop off on the way to checkout.",
    value:
      "Shows the team which funnel steps are leaking the most revenue, so they fix those first.",
    tech: ["Python", "SQL", "Funnel Analysis", "Conversion Analytics"],
    github: "https://github.com/Tarun110/Ecommerce-Analysis",
    featured: true,
  },
];

export type Dashboard = {
  name: string;
  problem: string;
  insight: string;
  value: string;
  tools: string[];
  link: string;
};

/**
 * Tableau / BI showcase. Curated around demonstrated domain expertise
 * (healthcare, supply chain, sales/customer, finance). Cards link to the
 * Tableau Public profile.
 */
export const dashboards: Dashboard[] = [
  {
    name: "Finance Analytics Dashboard",
    problem:
      "Finance stakeholders lacked a single, interactive view of revenue, expense, and profitability KPIs.",
    insight:
      "Consolidates financial performance, trend lines, and key metrics into one decision-ready dashboard.",
    value:
      "Less time pulling numbers together, more time acting on what they say.",
    tools: ["Tableau", "KPI Dashboards", "Data Storytelling"],
    link: "https://public.tableau.com/app/profile/tarun.sai.reddy.kummetha/viz/FinanceAnalyticsDashboard/Dashboard",
  },
  {
    name: "HR Analytics Dashboard",
    problem:
      "HR leaders needed visibility into workforce metrics like headcount, attrition, and employee demographics.",
    insight:
      "Surfaces attrition drivers, headcount distribution, and workforce demographics interactively.",
    value:
      "Gives HR a clear read for planning headcount and keeping good people.",
    tools: ["Tableau", "Workforce Analytics", "KPI Modeling"],
    link: "https://public.tableau.com/app/profile/tarun.sai.reddy.kummetha/viz/HRtableauworkbook/Q10",
  },
  {
    name: "Amazon Prime Content Dashboard",
    problem:
      "Understanding a large streaming catalog across genres, ratings, regions, and release trends is hard from raw data.",
    insight:
      "Breaks down the catalog by content type, genre, release year, and ratings to reveal viewing-trend patterns.",
    value:
      "Turns catalog data into clear content-strategy and composition insights.",
    tools: ["Tableau", "EDA", "Data Storytelling"],
    link: "https://public.tableau.com/app/profile/tarun.sai.reddy.kummetha/viz/AmazonPrimeDashboard_17462834365290/Dashboard1",
  },
  {
    name: "Supply Chain Analytics Dashboard",
    problem:
      "Fragmented supply-chain metrics made it hard to track OTIF, delivery performance, and fulfillment KPIs.",
    insight:
      "Consolidates OTIF, delivery performance, and supply-chain KPIs to pinpoint service bottlenecks.",
    value:
      "Improves customer fulfillment outcomes by exposing where delivery breaks down.",
    tools: ["Power BI", "OTIF Metrics", "KPI Dashboards"],
    link: "https://github.com/Tarun110/Supplychain-Analytics-PBI-Dashboard",
  },
];

export type EducationItem = {
  degree: string;
  field: string;
  school: string;
  location: string;
  period: string;
  gpa?: string;
  details?: string[];
};

export const education: EducationItem[] = [
  {
    degree: "Master of Science",
    field: "Data Science",
    school: "Stevens Institute of Technology",
    location: "Hoboken, NJ",
    period: "Aug 2023 – Dec 2024",
    gpa: "3.7",
    details: [
      "Provost Master's Scholarship recipient (2023–2024).",
      "Coursework: Applied Machine Learning, Deep Learning, Optimization for Data Science, Statistical Methods, Probability Theory.",
    ],
  },
  {
    degree: "Bachelor of Technology",
    field: "Electronics & Instrumentation Engineering",
    school: "Sree Vidyanikethan Engineering College",
    location: "Tirupati, IN",
    period: "Aug 2019 – May 2023",
    details: [
      "Led the Student Engagement Team at the SVEC AIM Student Chapter.",
      "Coursework: Python, Databases, SQL, Statistics, Artificial Intelligence.",
    ],
  },
];

export const certifications: { name: string; issuer: string }[] = [
  { name: "Azure Data Scientist Associate", issuer: "Microsoft" },
  { name: "IBM Applied AI Professional", issuer: "IBM" },
  { name: "Data Analytics", issuer: "Deloitte" },
  { name: "Introduction to LangChain & LangGraph", issuer: "LangChain" },
  { name: "Salesforce Developer", issuer: "Salesforce" },
];

export type ToolkitCategory = {
  category: string;
  items: string[];
};

export const toolkit: ToolkitCategory[] = [
  {
    category: "Machine Learning",
    items: [
      "Scikit-learn",
      "XGBoost",
      "Random Forest",
      "Predictive Modeling",
      "Feature Engineering",
      "Model Evaluation",
    ],
  },
  {
    category: "Generative AI",
    items: [
      "LangChain",
      "OpenAI API",
      "RAG",
      "Prompt Engineering",
      "Hugging Face",
      "Pinecone",
      "ChromaDB",
      "FAISS",
    ],
  },
  {
    category: "Data Engineering",
    items: [
      "ETL Pipelines",
      "Apache Spark",
      "Spark Structured Streaming",
      "dbt",
      "Data Modeling",
      "Data Governance",
    ],
  },
  {
    category: "MLOps & Deployment",
    items: [
      "Docker",
      "FastAPI",
      "Flask",
      "Airflow",
      "MLflow",
      "Drift Detection",
      "CI/CD",
      "Git",
    ],
  },
  {
    category: "Analytics & Stats",
    items: [
      "EDA",
      "A/B Testing",
      "Hypothesis Testing",
      "Time-Series Forecasting",
      "Statistical Analysis",
    ],
  },
  {
    category: "Visualization & BI",
    items: ["Tableau", "Power BI", "Looker", "Advanced Excel", "KPI Dashboards"],
  },
  {
    category: "Cloud Platforms",
    items: [
      "AWS S3",
      "AWS Glue",
      "Azure Databricks",
      "GCP BigQuery",
      "Cloud Data Fusion",
    ],
  },
  {
    category: "Databases",
    items: ["Snowflake", "BigQuery", "MS SQL Server", "MySQL"],
  },
  {
    category: "Programming Languages",
    items: ["Python", "SQL", "R", "Scala"],
  },
];

export type SocialProfile = {
  label: string;
  handle: string;
  description: string;
  href: string;
  icon: "github" | "linkedin" | "tableau" | "leetcode" | "hackerrank";
  group: "professional" | "coding";
};

export const profilesList: SocialProfile[] = [
  {
    label: "GitHub",
    handle: "@Tarun110",
    description:
      "20+ repos where most of this work lives: GenAI agents, ML pipelines, forecasting, and analytics.",
    href: "https://github.com/Tarun110",
    icon: "github",
    group: "professional",
  },
  {
    label: "LinkedIn",
    handle: "Tarun Sai Reddy K",
    description:
      "The fuller story: roles across finance and healthcare, plus what I'm working on now.",
    href: "https://www.linkedin.com/in/tarun-sai-reddy-k-3182b2237",
    icon: "linkedin",
    group: "professional",
  },
  {
    label: "Tableau Public",
    handle: "tarun.sai.reddy.kummetha",
    description:
      "Interactive dashboards across finance, HR, media, and supply-chain analytics.",
    href: "https://public.tableau.com/app/profile/tarun.sai.reddy.kummetha",
    icon: "tableau",
    group: "professional",
  },
  {
    label: "LeetCode",
    handle: "@Tarunnreddy",
    description:
      "Data structures & algorithms practice covering problem-solving and optimization fundamentals.",
    href: "https://leetcode.com/u/Tarunnreddy/",
    icon: "leetcode",
    group: "coding",
  },
  {
    label: "HackerRank",
    handle: "@tarunn10_sai05",
    description:
      "Coding challenges across SQL, Python, and problem-solving tracks.",
    href: "https://www.hackerrank.com/profile/tarunn10_sai05",
    icon: "hackerrank",
    group: "coding",
  },
];

export const navItems: { label: string; href: string }[] = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Dashboards", href: "#dashboards" },
  { label: "Education", href: "#education" },
  { label: "Toolkit", href: "#toolkit" },
  { label: "Profiles", href: "#profiles" },
  { label: "Contact", href: "#contact" },
];
