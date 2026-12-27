import { FaGraduationCap } from "react-icons/fa";
import {
  FiBookOpen,
  FiBriefcase,
  FiCamera,
  FiCpu,
  FiLayers,
} from "react-icons/fi";

export const STORY_PARAGRAPHS = [
  "I am a Computer Applications graduate currently pursuing my Master of Computer Applications at Chanakya University, Bengaluru. I am passionate about technology, artificial intelligence, machine learning, full-stack development and data-driven solutions.",
  "I enjoy transforming ideas into practical applications, exploring emerging technologies and continuously improving my technical expertise through hands-on projects.",
  "Beyond technology, photography is one of my creative interests. I enjoy capturing architecture, nature, wildlife and everyday moments through my lens.",
];

export const INTEREST_TAGS = [
  "Artificial Intelligence",
  "Machine Learning",
  "Full-Stack Development",
  "Data Analytics",
  "Photography",
];

export const JOURNEY_ITEMS = [
  {
    id: "mca",
    title: "Master of Computer Applications (MCA)",
    org: "Chanakya University, Bengaluru",
    period: "2026 – Present",
    status: "Currently Pursuing",
    highlight: null,
    detail: null,
    icon: FaGraduationCap,
  },
  {
    id: "bca",
    title: "Bachelor of Computer Applications (Honours)",
    org: "Chanakya University, Bengaluru",
    period: "2022 – 2026",
    status: "Successfully Completed",
    highlight: "CGPA: 8.14 / 10",
    detail: null,
    icon: FaGraduationCap,
  },
  {
    id: "intern",
    title: "App Admin Intern",
    org: "Daivbharathi",
    period: "Started December 2025",
    status: "Experience",
    highlight: null,
    detail:
      "Application management, backend configurations and platform operations.",
    icon: FiBriefcase,
  },
];

export const BEYOND_CODE_CARDS = [
  {
    id: "photography",
    title: "Photography",
    description:
      "Capturing architecture, nature, wildlife and everyday moments.",
    icon: FiCamera,
    to: "/gallery",
    linkLabel: "View Gallery",
  },
  {
    id: "ai-exploration",
    title: "AI Exploration",
    description:
      "Exploring artificial intelligence and emerging technologies.",
    icon: FiCpu,
    to: null,
  },
  {
    id: "building-projects",
    title: "Building Projects",
    description:
      "Transforming creative ideas into practical applications.",
    icon: FiLayers,
    to: "/projects",
    linkLabel: "View Projects",
  },
  {
    id: "continuous-learning",
    title: "Continuous Learning",
    description:
      "Developing new skills through curiosity and experimentation.",
    icon: FiBookOpen,
    to: null,
  },
];

export const VISION_TEXT =
  "To build meaningful, intelligent and scalable technology solutions that address real-world challenges while continuously growing as a developer, problem solver and innovator.";
