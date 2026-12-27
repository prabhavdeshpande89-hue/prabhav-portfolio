import {
  SiApachekafka,
  SiApachespark,
  SiArcgis,
  SiC,
  SiCanva,
  SiCplusplus,
  SiCss3,
  SiExpress,
  SiFastapi,
  SiGit,
  SiGithub,
  SiGoogleearthengine,
  SiGooglegemini,
  SiHtml5,
  SiJavascript,
  SiLinux,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiNumpy,
  SiOpencv,
  SiPandas,
  SiPostgresql,
  SiPython,
  SiQgis,
  SiReact,
  SiRender,
  SiSelenium,
  SiTailwindcss,
  SiTensorflow,
  SiTypescript,
  SiVercel,
  SiVite,
} from "react-icons/si";
import {
  FaAws,
  FaBookOpen,
  FaChartBar,
  FaFileExcel,
  FaJava,
  FaLightbulb,
  FaRocket,
  FaShieldAlt,
  FaSyncAlt,
  FaUsers,
} from "react-icons/fa";
import {
  FiAward,
  FiBarChart2,
  FiCheckSquare,
  FiCloud,
  FiCode,
  FiCompass,
  FiCpu,
  FiDatabase,
  FiEye,
  FiFileText,
  FiGlobe,
  FiLayers,
  FiLink,
  FiMessageSquare,
  FiServer,
  FiTool,
  FiZap,
} from "react-icons/fi";
import { VscVscode } from "react-icons/vsc";

export const SKILL_CATEGORIES = [
  {
    id: "programming",
    title: "Programming Languages",
    shortTitle: "Programming",
    icon: FiCode,
    description:
      "Core languages used for software engineering, algorithms, data workflows and automation.",
    skills: [
      { name: "Python", icon: SiPython, color: "#3776AB" },
      { name: "Java", icon: FaJava, color: "#EA2D2E" },
      { name: "C", icon: SiC, color: "#A8B9CC" },
      { name: "C++", icon: SiCplusplus, color: "#00599C" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, color: "#3178C6" },
    ],
  },
  {
    id: "fullstack",
    title: "Full Stack Development",
    shortTitle: "Full Stack",
    icon: FiLayers,
    description:
      "Modern frontend interfaces, RESTful backend services and end-to-end web architecture.",
    skills: [
      { name: "HTML5", icon: SiHtml5, color: "#E34F26" },
      { name: "CSS3", icon: SiCss3, color: "#2965F1" },
      { name: "React.js", icon: SiReact, color: "#61DAFB" },
      { name: "Vite", icon: SiVite, color: "#646CFF" },
      { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
      { name: "Express.js", icon: SiExpress, color: "#E5E7EB" },
      { name: "FastAPI", icon: SiFastapi, color: "#009688" },
      { name: "Tailwind CSS", icon: SiTailwindcss, color: "#38BDF8" },
      { name: "REST APIs", icon: FiServer, color: "#22D3EE" },
      { name: "Frontend–Backend Integration", icon: FiLink, color: "#22D3EE" },
    ],
  },
  {
    id: "aiml",
    title: "AI, ML & Generative AI",
    shortTitle: "AI & ML",
    icon: FiCpu,
    description:
      "Applied machine learning, computer vision pipelines and LLM-powered application workflows.",
    skills: [
      { name: "TensorFlow", icon: SiTensorflow, color: "#FF6F00" },
      { name: "YOLOv8", icon: FiEye, color: "#22D3EE" },
      { name: "OpenCV", icon: SiOpencv, color: "#5C3EE8" },
      { name: "Computer Vision", icon: FiEye, color: "#38BDF8" },
      { name: "Object Detection", icon: FiCompass, color: "#22D3EE" },
      { name: "RAG", icon: FiLayers, color: "#38BDF8" },
      { name: "LLM Integration", icon: FiZap, color: "#22D3EE" },
      { name: "Prompt Engineering", icon: FiMessageSquare, color: "#38BDF8" },
      { name: "Gemini API", icon: SiGooglegemini, color: "#8E75B2" },
      { name: "OpenRouter", icon: FiGlobe, color: "#22D3EE" },
    ],
  },
  {
    id: "data",
    title: "Data Analytics & Engineering",
    shortTitle: "Data & Analytics",
    icon: FiBarChart2,
    description:
      "Exploratory analysis, streaming data pipelines, statistical reasoning and BI reporting.",
    skills: [
      { name: "Pandas", icon: SiPandas, color: "#E5E7EB" },
      { name: "NumPy", icon: SiNumpy, color: "#4DABCF" },
      { name: "PySpark", icon: SiApachespark, color: "#E25A1C" },
      { name: "Kafka", icon: SiApachekafka, color: "#E5E7EB" },
      { name: "Power BI", icon: FaChartBar, color: "#F2C811" },
      { name: "Microsoft Excel", icon: FaFileExcel, color: "#217346" },
      { name: "Matplotlib", icon: FiBarChart2, color: "#38BDF8" },
      { name: "Statistical Analysis", icon: FiBarChart2, color: "#22D3EE" },
      { name: "Data Analysis", icon: FiDatabase, color: "#22D3EE" },
    ],
  },
  {
    id: "cloud",
    title: "Cloud & Databases",
    shortTitle: "Cloud & DB",
    icon: FiDatabase,
    description:
      "Relational, document and vector data stores alongside cloud hosting and access control.",
    skills: [
      { name: "AWS", icon: FaAws, color: "#FF9900" },
      { name: "AWS RDS", icon: FiCloud, color: "#FF9900" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
      { name: "MySQL", icon: SiMysql, color: "#4479A1" },
      { name: "MongoDB Atlas", icon: SiMongodb, color: "#47A248" },
      { name: "ChromaDB", icon: FiDatabase, color: "#22D3EE" },
      { name: "Vercel", icon: SiVercel, color: "#FFFFFF" },
      { name: "Render", icon: SiRender, color: "#46E3B7" },
      { name: "Cloud Deployment", icon: FiCloud, color: "#38BDF8" },
      { name: "RBAC Implementation", icon: FaShieldAlt, color: "#22D3EE" },
    ],
  },
  {
    id: "tools",
    title: "Testing & Developer Tools",
    shortTitle: "Testing & Tools",
    icon: FiTool,
    description:
      "Automated testing workflows, version control, Linux environments and productivity tooling.",
    skills: [
      { name: "Selenium", icon: SiSelenium, color: "#43B02A" },
      { name: "Page Object Model", icon: FiCheckSquare, color: "#22D3EE" },
      { name: "Automated Web Testing", icon: FiCheckSquare, color: "#38BDF8" },
      { name: "Git", icon: SiGit, color: "#F05032" },
      { name: "GitHub", icon: SiGithub, color: "#FFFFFF" },
      { name: "Linux", icon: SiLinux, color: "#FCC624" },
      { name: "VS Code", icon: VscVscode, color: "#007ACC" },
      { name: "Antigravity IDE", icon: FiCode, color: "#22D3EE" },
      { name: "Canva", icon: SiCanva, color: "#00C4CC" },
      { name: "MS Office", icon: FiFileText, color: "#38BDF8" },
    ],
  },
  {
    id: "gis",
    title: "GIS & Remote Sensing",
    shortTitle: "GIS",
    icon: FiGlobe,
    description:
      "Geospatial mapping, satellite imagery processing and environmental temperature analysis.",
    skills: [
      { name: "QGIS", icon: SiQgis, color: "#589632" },
      { name: "ArcGIS", icon: SiArcgis, color: "#2C7AC3" },
      { name: "Google Earth Engine", icon: SiGoogleearthengine, color: "#4285F4" },
      { name: "Satellite Data Analysis", icon: FiGlobe, color: "#22D3EE" },
    ],
  },
  {
    id: "professional",
    title: "Professional Skills",
    shortTitle: "Professional",
    icon: FiAward,
    description:
      "Collaborative mindset and hands-on engineering habits across academic and project teams.",
    skills: [
      { name: "Problem Solving", icon: FaLightbulb, color: "#F2C811" },
      { name: "Adaptability", icon: FaSyncAlt, color: "#22D3EE" },
      { name: "Team Collaboration", icon: FaUsers, color: "#38BDF8" },
      { name: "Continuous Learning", icon: FaBookOpen, color: "#22D3EE" },
      { name: "Fast Learner", icon: FiZap, color: "#38BDF8" },
      { name: "Real-world Project Experience", icon: FaRocket, color: "#22D3EE" },
    ],
  },
];

/* Deterministic 3D orbital node assignments (zero overlaps across 3 concentric rings) */
export const ECOSYSTEM_RINGS = [
  {
    id: "inner",
    rxFactor: 0.225,
    ryFactor: 0.2,
    speed: 0.00018, // rad/ms clockwise
    initialPhase: -0.4,
    nodes: [
      { name: "Python", categoryId: "programming", categoryLabel: "Programming Languages", icon: SiPython, color: "#4B8BBE" },
      { name: "React.js", categoryId: "fullstack", categoryLabel: "Full Stack Development", icon: SiReact, color: "#61DAFB" },
      { name: "TensorFlow", categoryId: "aiml", categoryLabel: "AI, ML & Generative AI", icon: SiTensorflow, color: "#FF7E1A" },
      { name: "FastAPI", categoryId: "fullstack", categoryLabel: "Full Stack Development", icon: SiFastapi, color: "#00BFA5" },
      { name: "PostgreSQL", categoryId: "cloud", categoryLabel: "Cloud & Databases", icon: SiPostgresql, color: "#6792E6" },
    ],
  },
  {
    id: "middle",
    rxFactor: 0.345,
    ryFactor: 0.32,
    speed: -0.00013, // counter-clockwise for subtle layered depth
    initialPhase: 0.25,
    nodes: [
      { name: "JavaScript", categoryId: "programming", categoryLabel: "Programming Languages", icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", categoryId: "programming", categoryLabel: "Programming Languages", icon: SiTypescript, color: "#4B97E8" },
      { name: "Node.js", categoryId: "fullstack", categoryLabel: "Full Stack Development", icon: SiNodedotjs, color: "#68BD54" },
      { name: "YOLOv8", categoryId: "aiml", categoryLabel: "AI, ML & Generative AI", icon: FiEye, color: "#22D3EE" },
      { name: "MongoDB Atlas", categoryId: "cloud", categoryLabel: "Cloud & Databases", icon: SiMongodb, color: "#4FC450" },
      { name: "AWS", categoryId: "cloud", categoryLabel: "Cloud & Databases", icon: FaAws, color: "#FFA726" },
    ],
  },
  {
    id: "outer",
    rxFactor: 0.455,
    ryFactor: 0.44,
    speed: 0.00009,
    initialPhase: 0.65,
    nodes: [
      { name: "Java", categoryId: "programming", categoryLabel: "Programming Languages", icon: FaJava, color: "#F25C54" },
      { name: "C++", categoryId: "programming", categoryLabel: "Programming Languages", icon: SiCplusplus, color: "#3B82F6" },
      { name: "Kafka", categoryId: "data", categoryLabel: "Data Analytics & Engineering", icon: SiApachekafka, color: "#E5E7EB" },
      { name: "Power BI", categoryId: "data", categoryLabel: "Data Analytics & Engineering", icon: FaChartBar, color: "#F2C811" },
      { name: "Selenium", categoryId: "tools", categoryLabel: "Testing & Developer Tools", icon: SiSelenium, color: "#4ED135" },
      { name: "Git", categoryId: "tools", categoryLabel: "Testing & Developer Tools", icon: SiGit, color: "#F26449" },
      { name: "QGIS", categoryId: "gis", categoryLabel: "GIS & Remote Sensing", icon: SiQgis, color: "#72BC3E" },
    ],
  },
];

export const ALL_SKILLS_FLAT = SKILL_CATEGORIES.flatMap((category) =>
  category.skills.map((skill) => ({
    ...skill,
    categoryId: category.id,
    categoryTitle: category.title,
    categoryShort: category.shortTitle,
  }))
);

/* Featured 9 flagship nodes shown in the orbital ecosystem when "All Skills" is active */
export const FEATURED_ORBIT_NODES = [
  { name: "Python", categoryId: "programming", categoryLabel: "Programming Languages", icon: SiPython, color: "#4B8BBE" },
  { name: "React.js", categoryId: "fullstack", categoryLabel: "Full Stack Development", icon: SiReact, color: "#61DAFB" },
  { name: "TensorFlow", categoryId: "aiml", categoryLabel: "AI, ML & Generative AI", icon: SiTensorflow, color: "#FF7E1A" },
  { name: "JavaScript", categoryId: "programming", categoryLabel: "Programming Languages", icon: SiJavascript, color: "#F7DF1E" },
  { name: "FastAPI", categoryId: "fullstack", categoryLabel: "Full Stack Development", icon: SiFastapi, color: "#00BFA5" },
  { name: "YOLOv8", categoryId: "aiml", categoryLabel: "AI, ML & Generative AI", icon: FiEye, color: "#22D3EE" },
  { name: "PostgreSQL", categoryId: "cloud", categoryLabel: "Cloud & Databases", icon: SiPostgresql, color: "#6792E6" },
  { name: "AWS", categoryId: "cloud", categoryLabel: "Cloud & Databases", icon: FaAws, color: "#FFA726" },
  { name: "Git", categoryId: "tools", categoryLabel: "Testing & Developer Tools", icon: SiGit, color: "#F26449" },
];

export const TOTAL_SKILL_COUNT = ALL_SKILLS_FLAT.length;
