// TECH
import bigData from "../../assets/certificates/tech_infosys_big_data_2025.jpg";
import powerBIviz from "../../assets/certificates/tech_infosys_powerbi_data_visualization_2025.jpg";
import powerBIfund from "../../assets/certificates/tech_infosys_powerbi_fundamentals_2025.jpg";
import biIntro from "../../assets/certificates/tech_infosys_business_intelligence_intro_2025.jpg";
import cognifyz from "../../assets/certificates/tech_cognifyz_web_dev_internship_2025.jpg";
import hex from "../../assets/certificates/tech_hexsoftwares_web_development_internship_2025.jpg";
import cProg from "../../assets/certificates/tech_simplilearn_c_programming_2025.jpg";
import sql from "../../assets/certificates/tech_cuvette_sql_joins_micro_course_2025.jpg";

// OTHERS
import sebi from "../../assets/certificates/other_sebi_investor_certification_2025.jpg";
import nism from "../../assets/certificates/other_nism_financial_literacy_quiz_2025.jpg";
import cuApp from "../../assets/certificates/other_chanakya_university_appreciation.jpg";
import cuTemple from "../../assets/certificates/other_chanakya_university_temples_management_appreciation_2024.jpg";
import green from "../../assets/certificates/other_green_campus_appreciation_2023.jpg";

export const CERTIFICATE_CATEGORIES = [
  { id: "all", label: "All Certificates" },
  { id: "tech", label: "Technical" },
  { id: "others", label: "Other Achievements" },
];

export const CERTIFICATES = [
  // Technical
  {
    id: 1,
    title: "Web Development Internship",
    org: "Cognifyz Technologies",
    year: "2025",
    image: cognifyz,
    type: "tech",
    categoryLabel: "Technical",
  },
  {
    id: 2,
    title: "Web Development Virtual Internship",
    org: "Hex Softwares",
    year: "2025",
    image: hex,
    type: "tech",
    categoryLabel: "Technical",
  },
  {
    id: 3,
    title: "Big Data Analytics",
    org: "Infosys Springboard",
    year: "2025",
    image: bigData,
    type: "tech",
    categoryLabel: "Technical",
  },
  {
    id: 4,
    title: "Hands-On Data Visualization with Power BI",
    org: "Infosys Springboard",
    year: "2025",
    image: powerBIviz,
    type: "tech",
    categoryLabel: "Technical",
  },
  {
    id: 5,
    title: "Learning Microsoft Power BI",
    org: "Infosys Springboard",
    year: "2025",
    image: powerBIfund,
    type: "tech",
    categoryLabel: "Technical",
  },
  {
    id: 6,
    title: "Introduction to Business Intelligence",
    org: "Infosys Springboard",
    year: "2025",
    image: biIntro,
    type: "tech",
    categoryLabel: "Technical",
  },
  {
    id: 7,
    title: "C Programming Fundamentals",
    org: "Simplilearn SkillUp",
    year: "2025",
    image: cProg,
    type: "tech",
    categoryLabel: "Technical",
  },
  {
    id: 8,
    title: "SQL Joins – Micro Course",
    org: "Cuvette",
    year: "2025",
    image: sql,
    type: "tech",
    categoryLabel: "Technical",
  },

  // Other Achievements
  {
    id: 9,
    title: "Investor Certification Examination",
    org: "SEBI / NISM",
    year: "2025",
    image: sebi,
    type: "others",
    categoryLabel: "Other Achievements",
  },
  {
    id: 10,
    title: "National Financial Literacy Quiz",
    org: "NISM",
    year: "2025",
    image: nism,
    type: "others",
    categoryLabel: "Other Achievements",
  },
  {
    id: 11,
    title: "Certificate of Appreciation",
    org: "Chanakya University",
    year: "2023",
    image: cuApp,
    type: "others",
    categoryLabel: "Other Achievements",
  },
  {
    id: 12,
    title: "Student Ambassador – Temples Management Conference",
    org: "Chanakya University",
    year: "2024",
    image: cuTemple,
    type: "others",
    categoryLabel: "Other Achievements",
  },
  {
    id: 13,
    title: "Green Campus Campaign – Appreciation",
    org: "Green Campus Awards",
    year: "2023",
    image: green,
    type: "others",
    categoryLabel: "Other Achievements",
  },
];
