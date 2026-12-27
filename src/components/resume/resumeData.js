import {
  SiFastapi,
  SiGit,
  SiJavascript,
  SiLinux,
  SiMongodb,
  SiNodedotjs,
  SiNumpy,
  SiPandas,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTensorflow,
  SiTypescript,
} from "react-icons/si";
import { FaAws, FaChartBar, FaJava } from "react-icons/fa";

export const RESUME_PDF_PATH = `${import.meta.env.BASE_URL}Prabhav_Deshpande_Resume_Final.pdf?v=6`;
export const RESUME_FILE_NAME = "Prabhav_Deshpande_Resume_Final.pdf";

export const PROFILE_INFO = {
  name: "Prabhav Deshpande",
  role: "MCA Student | AI & ML | Full-Stack Developer",
  location: "Hosapete, Karnataka",
  email: "prabhavd2004@gmail.com",
  phone: "+91 9481265714",
  phoneHref: "tel:+919481265714",
  github: "https://github.com/prabhavdeshpande89-hue",
  linkedin: "https://www.linkedin.com/in/prabhav-deshpande-90b184305/",
};

export const SUMMARY_TEXT = {
  beforeCgpa:
    "Computer Applications graduate with a BCA Honours degree and CGPA of ",
  cgpa: "8.14 / 10",
  afterCgpa:
    ", currently pursuing MCA at Chanakya University, Bengaluru. Focused on Artificial Intelligence, Machine Learning, Data Analytics and Full-Stack Development — building AI-powered applications, REST APIs, data-driven solutions and cloud-based systems.",
};

export const EDUCATION_TIMELINE = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "Chanakya University, Bengaluru",
    period: "2026 – Present",
    status: "Currently Pursuing",
    highlight: null,
  },
  {
    degree: "Bachelor of Computer Applications (Honours)",
    institution: "Chanakya University, Bengaluru",
    period: "2022 – 2026",
    status: "Completed",
    highlight: "CGPA: 8.14 / 10",
  },
];

export const EXPERIENCE_ITEMS = [
  {
    role: "App Admin Intern",
    organization: "Daivbharathi",
    period: "Dec 2025 – Present",
    type: "Current Role",
    description:
      "Managing application content, backend configurations, and coordinating with the development team to support smooth platform operations.",
  },
  {
    role: "Web Development Internship",
    organization: "Cognifyz Technologies",
    period: "2025",
    type: "Certified Internship",
    description: null,
  },
  {
    role: "Web Development Virtual Internship",
    organization: "Hex Softwares",
    period: "2025",
    type: "Certified Internship",
    description: null,
  },
];

export const OVERVIEW_DOMAINS = [
  "Artificial Intelligence & ML",
  "Full-Stack Development",
  "Data Analytics",
  "Cloud & APIs",
];

export const RESUME_SKILL_GROUPS = [
  {
    id: "languages",
    title: "Languages",
    items: [
      { name: "Python", icon: SiPython, color: "#4B8BBE" },
      { name: "Java", icon: FaJava, color: "#F25C54" },
      { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
      { name: "TypeScript", icon: SiTypescript, color: "#4B97E8" },
    ],
  },
  {
    id: "web",
    title: "Web & Backend",
    items: [
      { name: "React.js", icon: SiReact, color: "#61DAFB" },
      { name: "FastAPI", icon: SiFastapi, color: "#00BFA5" },
      { name: "Node.js", icon: SiNodedotjs, color: "#68BD54" },
      { name: "PostgreSQL", icon: SiPostgresql, color: "#6792E6" },
    ],
  },
  {
    id: "ai-data",
    title: "AI, ML & Data",
    items: [
      { name: "TensorFlow", icon: SiTensorflow, color: "#FF7E1A" },
      { name: "Pandas", icon: SiPandas, color: "#E5E7EB" },
      { name: "NumPy", icon: SiNumpy, color: "#4DABCF" },
      { name: "Power BI", icon: FaChartBar, color: "#F2C811" },
    ],
  },
  {
    id: "cloud-tools",
    title: "Cloud, DB & Tools",
    items: [
      { name: "AWS", icon: FaAws, color: "#FFA726" },
      { name: "MongoDB", icon: SiMongodb, color: "#4FC450" },
      { name: "Git", icon: SiGit, color: "#F26449" },
      { name: "Linux", icon: SiLinux, color: "#FCC624" },
    ],
  },
];
