import projectImage1 from "../../assets/P_1.png";
import projectImage2 from "../../assets/P_2.jpg";
import projectImage3 from "../../assets/P_3.png";
import projectImage4 from "../../assets/P_4.png";
import projectImage5 from "../../assets/P_5.png";
import projectImage6 from "../../assets/P_6.png";
import projectImage7 from "../../assets/P_7.png";
import projectImage8 from "../../assets/P_8.png";
import projectImage9 from "../../assets/P_9.png";
import projectImage10 from "../../assets/P_10.png";
import projectImage11 from "../../assets/P_11.png";
import projectImage12 from "../../assets/P_12.png";

export const PROJECT_CATEGORIES = [
  "All Projects",
  "AI & Machine Learning",
  "Full Stack Development",
  "Data Analytics",
  "Cloud & Data Engineering",
  "Automation & Testing",
  "GIS & Remote Sensing",
];

/*
 * Future Project Template:
 * Import its real image asset above, then prepend an entry matching this shape:
 *
 * {
 *   id: "unique-project-slug",
 *   title: "Project Title",
 *   image: importedImageAsset,
 *   imageAlt: "Descriptive alt text for the preview image",
 *   description: "Complete project description shown in the details modal.",
 *   categories: ["AI & Machine Learning", "Full Stack Development"],
 *   technologies: ["Tech 1", "Tech 2"],
 *   githubUrl: "https://github.com/...",
 *   liveUrl: "https://...", // or null if not deployed
 * },
 */

export const PROJECTS = [
  {
    id: "agenthub-ai",
    title: "AgentHub AI – Open Agentic Web",
    image: projectImage12,
    imageAlt: "AgentHub AI – Open Agentic Web preview",
    description:
      "A unified platform for discovering, validating and orchestrating open agentic networks.",
    detailedDescription:
      "AgentHub AI is an agent-ready web platform developed for the Open Agentic Web Challenge and aligned with Open Agentic Web MVP Profile 0.3. It enables the discovery, validation and orchestration of open agentic networks through structured interfaces, agent manifests and a browser-based playground.",
    categories: ["AI & Machine Learning", "Full Stack Development"],
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Three.js",
      "Ajv",
      "React Router",
      "Vercel",
    ],
    features: [
      "Discover Agents & Registry with live HTTPS manifest discovery, keyword search, and local persistence.",
      "Three-Agent Browser Playground (task_coordinator, discovery_agent, validation_agent) with interactive 3D/2D topology.",
      "Deterministic MVP Profile 0.3 Spec Validator with syntax-highlighted JSON editor and structured findings.",
      "Activity Logs observability dashboard with KPI tiles, execution waterfall timeline, and JSON/CSV export.",
      "Zero-Key core tooling, memory-first BYOK API key handling, and explicit origin consent guardrails.",
    ],
    achievement:
      "Successfully passed 26 public HTTPS conformance checks with zero warnings and zero failures.",
    githubUrl: "https://github.com/prabhavdeshpande89-hue/agenthub-ai",
    liveUrl: "https://agenthub-ai-phi.vercel.app/",
  },
  {
    id: "skillora-ai-learning-marketplace",
    title: "Skillora – AI Learning Marketplace",
    image: projectImage11,
    imageAlt: "Skillora AI Learning Marketplace preview",
    description:
      "AI-powered learning marketplace that helps users discover educational resources, receive intelligent learning assistance through Google Gemini AI, and purchase learning content seamlessly using PayPal.",
    categories: ["AI & Machine Learning", "Full Stack Development"],
    technologies: [
      "FastAPI",
      "MongoDB Atlas",
      "Google Gemini AI",
      "PayPal",
      "TypeScript",
    ],
    githubUrl:
      "https://github.com/prabhavdeshpande89-hue/skillora-ai-learning-marketplace",
    liveUrl: "https://skillora-ai-ten.vercel.app/",
  },
  {
    id: "videonote-ai",
    title: "VideoNote AI",
    image: projectImage10,
    imageAlt: "VideoNote AI project preview",
    description:
      "AI-powered web application that converts YouTube videos into transcripts and structured notes, making long-form video content easier to understand and review.",
    categories: ["AI & Machine Learning", "Full Stack Development"],
    technologies: [
      "FastAPI",
      "OpenAI Whisper",
      "OpenRouter",
      "yt-dlp",
      "FFmpeg",
    ],
    githubUrl:
      "https://github.com/prabhavdeshpande89-hue/AI-Video-Notes-Extractor",
    liveUrl: "https://ai-video-notes-extractor.vercel.app/",
  },
  {
    id: "temple-monument-detection-yolov8",
    title: "Temple and Monument Detection Using YOLOv8",
    image: projectImage2,
    imageAlt: "Temple and Monument Detection Using YOLOv8 preview",
    description:
      "Real-time object detection system using YOLOv8 for intelligent tourism and cultural heritage applications.",
    categories: ["AI & Machine Learning"],
    technologies: [
      "Python",
      "YOLOv8",
      "OpenCV",
      "Deep Learning",
      "ML Models",
    ],
    githubUrl:
      "https://github.com/prabhavdeshpande89-hue/Temple-and-Monument-Detection-Using-YOLOv8",
    liveUrl: null,
  },
  {
    id: "cloud-based-rbac-system",
    title: "Cloud Based RBAC System",
    image: projectImage5,
    imageAlt: "Cloud Based RBAC System preview",
    description:
      "Cloud-deployed RBAC system with JWT authentication and secure access control.",
    categories: ["Full Stack Development", "Cloud & Data Engineering"],
    technologies: ["Node.js", "Express", "PostgreSQL", "AWS RDS", "JWT"],
    githubUrl: "https://github.com/prabhavdeshpande89-hue/cloud-rbac",
    liveUrl: "https://cloud-rbac.vercel.app/",
  },
  {
    id: "real-time-weather-analytics",
    title: "Real-Time Weather Analytics (Bangalore)",
    image: projectImage6,
    imageAlt: "Real-Time Weather Analytics (Bangalore) preview",
    description:
      "Streaming pipeline using Kafka, PostgreSQL, and Superset for real-time weather analytics.",
    categories: ["Cloud & Data Engineering", "Data Analytics"],
    technologies: [
      "Python",
      "Kafka",
      "PostgreSQL",
      "Superset",
      "OpenWeather API",
    ],
    githubUrl:
      "https://github.com/prabhavdeshpande89-hue/Real-time-weather-analytics-Banglore-",
    liveUrl: null,
  },
  {
    id: "universal-file-to-pdf-converter",
    title: "Universal File to PDF Converter",
    image: projectImage9,
    imageAlt: "Universal File to PDF Converter preview",
    description:
      "Full-stack web application that converts Office documents into PDF instantly in the browser. Built with React frontend and Node.js backend, using LibreOffice for server-side document conversion and deployed on Vercel and Render.",
    categories: ["Full Stack Development"],
    technologies: [
      "React.js",
      "Node.js",
      "Express.js",
      "LibreOffice",
      "Vercel",
      "Render",
    ],
    githubUrl: "https://github.com/prabhavdeshpande89-hue/pdf-converter",
    liveUrl: "https://pdf-converter-rho.vercel.app",
  },
  {
    id: "landscape-dynamics-lst",
    title: "Impact of Landscape Dynamics on Land Surface Temperature",
    image: projectImage3,
    imageAlt:
      "Impact of Landscape Dynamics on Land Surface Temperature preview",
    description:
      "Satellite-based LST analysis using GIS and remote sensing to identify urban heat islands and climate-driven changes.",
    categories: ["GIS & Remote Sensing", "Data Analytics"],
    technologies: ["MODIS & Landsat-8", "GEE", "QGIS", "Python", "Excel"],
    githubUrl:
      "https://github.com/prabhavdeshpande89-hue/Impact-of-Landscape-Dynamics-on-Land-Surface-Temperature",
    liveUrl: null,
  },
  {
    id: "telecom-churn-analysis",
    title: "Telecom Churn Analysis",
    image: projectImage4,
    imageAlt: "Telecom Churn Analysis preview",
    description:
      "Exploratory data analysis to identify churn patterns and business insights using Python.",
    categories: ["Data Analytics"],
    technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    githubUrl:
      "https://github.com/prabhavdeshpande89-hue/Telecom-Churn-Analysis",
    liveUrl: null,
  },
  {
    id: "automated-web-testing-selenium",
    title: "Automated Web Testing using Selenium",
    image: projectImage7,
    imageAlt: "Automated Web Testing using Selenium preview",
    description:
      "Selenium automation framework using Page Object Model (POM) to reduce manual testing effort.",
    categories: ["Automation & Testing"],
    technologies: ["Python", "Selenium", "POM", "ChromeDriver", "PyCharm"],
    githubUrl:
      "https://github.com/prabhavdeshpande89-hue/Selenium-Automation-Testing",
    liveUrl: null,
  },
  {
    id: "airline-destination-data-analysis",
    title: "Airline and Destination Data Analysis (Excel)",
    image: projectImage1,
    imageAlt: "Airline and Destination Data Analysis preview",
    description:
      "Data-driven analysis of airline and destination performance, focusing on trends, growth metrics, and actionable insights.",
    categories: ["Data Analytics"],
    technologies: [
      "Microsoft Excel",
      "Statistical Analysis",
      "Data Visualization",
      "EDA",
    ],
    githubUrl:
      "https://github.com/prabhavdeshpande89-hue/airline-destination-data-analysis",
    liveUrl: null,
  },
  {
    id: "personal-portfolio-website",
    title: "Personal Portfolio Website",
    image: projectImage8,
    imageAlt: "Personal Portfolio Website preview",
    description:
      "Modern, fully responsive portfolio website built with React.js and Framer Motion, featuring smooth animations, reusable components, and optimized GitHub Pages deployment. Designed with clean UI/UX for seamless desktop and mobile experience.",
    categories: ["Full Stack Development"],
    technologies: [
      "React.js",
      "JavaScript",
      "Framer Motion",
      "CSS",
      "GitHub Pages",
    ],
    githubUrl: "https://github.com/prabhavdeshpande89-hue/prabhav-portfolio",
    liveUrl: "https://prabhavdeshpande89-hue.github.io/prabhav-portfolio",
  },
];
