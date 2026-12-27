import {
  FaGithub,
  FaLinkedinIn,
  FaEnvelope,
  FaWhatsapp,
  FaInstagram,
  FaGraduationCap,
} from "react-icons/fa";
import { FiAward, FiMapPin } from "react-icons/fi";

export const HERO_CONTENT = {
  greeting: "Hello, I'm",
  nameFirst: "Prabhav",
  nameLast: "Deshpande",
  roles: ["MCA Student", "Full Stack Developer", "AI & ML Enthusiast"],
  description:
    "Currently pursuing a Master of Computer Applications at Chanakya University, Bengaluru. Passionate about building intelligent, scalable and user-centric applications using Artificial Intelligence, Full Stack Development and Data Science.",
  resumeFileName: "Prabhav_Deshpande_Resume_Final.pdf",
};

export const COMPACT_INFO_CARDS = [
  {
    id: "education",
    label: "Education",
    value: "MCA, Chanakya University",
    icon: FaGraduationCap,
  },
  {
    id: "qualification",
    label: "Qualification",
    value: "BCA Honours, CGPA 8.14",
    icon: FiAward,
  },
  {
    id: "location",
    label: "Location",
    value: "Bengaluru, Karnataka, India",
    icon: FiMapPin,
  },
];

export const SOCIAL_LINKS = [
  {
    label: "GitHub",
    href: "https://github.com/prabhavdeshpande89-hue",
    icon: FaGithub,
    external: true,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/prabhav-deshpande-90b184305/",
    icon: FaLinkedinIn,
    external: true,
  },
  {
    label: "Email",
    href: "mailto:prabhavd2004@gmail.com",
    icon: FaEnvelope,
    external: false,
  },
  {
    label: "WhatsApp",
    href: "https://wa.me/9481265714",
    icon: FaWhatsapp,
    external: true,
  },
  {
    label: "Instagram",
    href: "https://instagram.com/__mr.road.hunter__",
    icon: FaInstagram,
    external: true,
  },
];
