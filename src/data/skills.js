// src/data/skills.js (or constants/skills.js)
import { 
  FaReact, FaHtml5, FaJs, FaCss3Alt, FaGitAlt, FaNodeJs,
  FaDatabase, FaHandshake, FaShieldAlt, FaCogs, FaUsers, 
  FaStar, FaBriefcase, FaChartBar 
} from 'react-icons/fa';

import { 
  SiNextdotjs, SiTailwindcss, SiTypescript, SiVite, SiVercel,
  SiBootstrap, SiWebpack 
} from 'react-icons/si';

export const skills = {
  uz: [
    // === TEXNIK KO'NIKLAR ===
    { id: 1,  name: "HTML",             icon: FaHtml5,      experience: "1 yil" },
    { id: 2,  name: "CSS",              icon: FaCss3Alt,    experience: "1 yil" },
    { id: 3,  name: "JavaScript",       icon: FaJs,         experience: "1 yil" },
    { id: 4,  name: "TypeScript",       icon: SiTypescript, experience: "8 oy" },
    { id: 5,  name: "React",            icon: FaReact,      experience: "1 yil" },
    { id: 6,  name: "Next.js",          icon: SiNextdotjs,  experience: "6 oy" },
    { id: 7,  name: "Tailwind CSS",     icon: SiTailwindcss,experience: "1 yil" },
    { id: 8,  name: "Bootstrap",        icon: SiBootstrap,  experience: "8 oy" },      // ← added
    { id: 9,  name: "Vite",             icon: SiVite,       experience: "1 yil" },
    { id: 10, name: "Webpack",          icon: SiWebpack,    experience: "6 oy" },      // ← added
    { id: 11, name: "Node.js",          icon: FaNodeJs,     experience: "4 oy" },
    { id: 12, name: "Git",              icon: FaGitAlt,     experience: "1 yil" },
    { id: 13, name: "Vercel",           icon: SiVercel,     experience: "1 yil" },

    // === BIZNES VA RAHBARLIK KO'NIKLAR ===
    { id: 14, name: "CRM Boshqaruvi",           icon: FaDatabase,   experience: "5+ yil" },
    { id: 15, name: "B2B Sotuv Strategiyasi",   icon: FaChartBar,   experience: "5+ yil" },
    { id: 16, name: "Nizolarni Hal Qilish",     icon: FaShieldAlt,  experience: "5+ yil" },
    { id: 17, name: "Savdo Xizmatlari",         icon: FaHandshake,  experience: "5+ yil" },
    { id: 18, name: "Operatsiyalarni Boshqarish",icon: FaCogs,       experience: "5+ yil" },
    { id: 19, name: "Jamoa Rahbarligi",         icon: FaUsers,      experience: "5+ yil" },
    { id: 20, name: "Obro'ni Boshqarish",       icon: FaStar,       experience: "5+ yil" },
    { id: 21, name: "Mijozlarni Kirish Jarayoni",icon: FaBriefcase,  experience: "5+ yil" }
  ],
  en: [
    // === TECHNICAL SKILLS ===
    { id: 1,  name: "HTML",             icon: FaHtml5,      experience: "1 Year" },
    { id: 2,  name: "CSS",              icon: FaCss3Alt,    experience: "1 Year" },
    { id: 3,  name: "JavaScript",       icon: FaJs,         experience: "1 Year" },
    { id: 4,  name: "TypeScript",       icon: SiTypescript, experience: "8 Months" },
    { id: 5,  name: "React",            icon: FaReact,      experience: "1 Year" },
    { id: 6,  name: "Next.js",          icon: SiNextdotjs,  experience: "6 Months" },
    { id: 7,  name: "Tailwind CSS",     icon: SiTailwindcss,experience: "1 Year" },
    { id: 8,  name: "Bootstrap",        icon: SiBootstrap,  experience: "8 Months" },   // ← added
    { id: 9,  name: "Vite",             icon: SiVite,       experience: "1 Year" },
    { id: 10, name: "Webpack",          icon: SiWebpack,    experience: "6 Months" },   // ← added
    { id: 11, name: "Node.js",          icon: FaNodeJs,     experience: "4 Months" },
    { id: 12, name: "Git",              icon: FaGitAlt,     experience: "1 Year" },
    { id: 13, name: "Vercel",           icon: SiVercel,     experience: "1 Year" },

    // === BUSINESS & LEADERSHIP SKILLS ===
    { id: 14, name: "CRM Management",           icon: FaDatabase,   experience: "5+ Years" },
    { id: 15, name: "B2B Sales Strategy",       icon: FaChartBar,   experience: "5+ Years" },
    { id: 16, name: "Dispute Resolution",       icon: FaShieldAlt,  experience: "5+ Years" },
    { id: 17, name: "Merchant Services",        icon: FaHandshake,  experience: "5+ Years" },
    { id: 18, name: "Operations Management",    icon: FaCogs,       experience: "5+ Years" },
    { id: 19, name: "Team Leadership",          icon: FaUsers,      experience: "5+ Years" },
    { id: 20, name: "Reputation Engineering",   icon: FaStar,       experience: "5+ Years" },
    { id: 21, name: "Client Onboarding",        icon: FaBriefcase,  experience: "5+ Years" }
  ]
};