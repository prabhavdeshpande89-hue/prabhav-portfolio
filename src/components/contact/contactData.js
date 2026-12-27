import {
  FaEnvelope,
  FaGithub,
  FaInstagram,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa";
import { FiBriefcase, FiMail, FiMapPin } from "react-icons/fi";

/* ================= GOOGLE SHEETS / APPS SCRIPT ENDPOINT ================= */
/* Version 3 Web App deployment (Portfolio Contact Management API) */
export const SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbyBYXaq9dk66YZkko4kq5QLnNhSeZSnU1k-izRJMbEUFgQuAhZdF4o0fCfmBzc0-tK7/exec";

/* ================= CONFIGURABLE AVAILABILITY STATUS ================= */
export const AVAILABILITY_CONFIG = {
  isAvailable: true,
  heading: "Open to Opportunities",
  description: "Internships · Projects · Collaborations",
};

/* ================= CONTACT DETAILS (REUSED FROM PORTFOLIO) ================= */
export const CONTACT_INFO_ITEMS = [
  {
    id: "email",
    label: "Email",
    value: "prabhavd2004@gmail.com",
    href: "mailto:prabhavd2004@gmail.com",
    icon: FiMail,
  },
  {
    id: "location",
    label: "Location",
    value: "Bengaluru, Karnataka, India",
    href: null,
    icon: FiMapPin,
  },
  {
    id: "role",
    label: "Current Role",
    value: "MCA Student & Developer",
    href: null,
    icon: FiBriefcase,
  },
];

/* ================= SOCIAL MEDIA LINKS (ORIGINAL URLS PRESERVED) ================= */
export const SOCIAL_LINKS = [
  {
    id: "github",
    label: "GitHub",
    tooltip: "GitHub — @prabhavdeshpande89-hue",
    href: "https://github.com/prabhavdeshpande89-hue",
    icon: FaGithub,
    external: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    tooltip: "LinkedIn — Prabhav Deshpande",
    href: "https://www.linkedin.com/in/prabhav-deshpande-90b184305/",
    icon: FaLinkedinIn,
    external: true,
  },
  {
    id: "email",
    label: "Email",
    tooltip: "Email — prabhavd2004@gmail.com",
    href: "mailto:prabhavd2004@gmail.com",
    icon: FaEnvelope,
    external: false,
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    tooltip: "WhatsApp — Chat directly",
    href: "https://wa.me/9481265714",
    icon: FaWhatsapp,
    external: true,
  },
  {
    id: "instagram",
    label: "Instagram",
    tooltip: "Instagram — @__mr.road.hunter__",
    href: "https://instagram.com/__mr.road.hunter__",
    icon: FaInstagram,
    external: true,
  },
];
