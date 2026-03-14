import { 
  FaReact, FaHtml5, FaJs, FaCss3Alt, FaGitAlt, FaNodeJs,
  FaDatabase, FaHandshake, FaShieldAlt, FaCogs, FaUsers, 
  FaStar, FaBriefcase, FaChartBar 
} from 'react-icons/fa';
import { 
  SiNextdotjs, SiTailwindcss, SiTypescript, SiVite, SiVercel 
} from 'react-icons/si';

export const skills = {
  uz: [
    // === TECHNICAL SKILLS ===
    { id: 1,  name: "HTML",             icon: FaHtml5,      experience: "2 yil" },
    { id: 2,  name: "CSS",              icon: FaCss3Alt,    experience: "2 yil" },
    { id: 3,  name: "JavaScript",       icon: FaJs,         experience: "1.5 yil" },
    { id: 4,  name: "TypeScript",       icon: SiTypescript, experience: "10 oy" },
    { id: 5,  name: "React",            icon: FaReact,      experience: "1 yil" },
    { id: 6,  name: "Next.js",          icon: SiNextdotjs,  experience: "6 oy" },
    { id: 7,  name: "Tailwind CSS",     icon: SiTailwindcss,experience: "1 yil" },
    { id: 8,  name: "Vite",             icon: SiVite,       experience: "1 yil" },
    { id: 9,  name: "Node.js",          icon: FaNodeJs,     experience: "4 oy" },
    { id: 10, name: "Git",              icon: FaGitAlt,     experience: "1 yil" },
    { id: 11, name: "Vercel",           icon: SiVercel,     experience: "1 yil" },

    // === BUSINESS & LEADERSHIP SKILLS (your auto-transport superpower) ===
    { id: 12, name: "CRM Management",           icon: FaDatabase,   experience: "5+ yil" },
    { id: 13, name: "B2B Sales Strategy",       icon: FaChartBar,   experience: "5+ yil" },
    { id: 14, name: "Dispute Resolution",       icon: FaShieldAlt,  experience: "5+ yil" },
    { id: 15, name: "Merchant Services",        icon: FaHandshake,  experience: "5+ yil" },
    { id: 16, name: "Operations Management",    icon: FaCogs,       experience: "5+ yil" },
    { id: 17, name: "Team Leadership",          icon: FaUsers,      experience: "5+ yil" },
    { id: 18, name: "Reputation Engineering",   icon: FaStar,       experience: "5+ yil" },
    { id: 19, name: "Client Onboarding",        icon: FaBriefcase,  experience: "5+ yil" }
  ],
  en: [
    // === TECHNICAL SKILLS ===
    { id: 1,  name: "HTML",             icon: FaHtml5,      experience: "2 Years" },
    { id: 2,  name: "CSS",              icon: FaCss3Alt,    experience: "2 Years" },
    { id: 3,  name: "JavaScript",       icon: FaJs,         experience: "1.5 Years" },
    { id: 4,  name: "TypeScript",       icon: SiTypescript, experience: "10 Months" },
    { id: 5,  name: "React",            icon: FaReact,      experience: "1 Year" },
    { id: 6,  name: "Next.js",          icon: SiNextdotjs,  experience: "6 Months" },
    { id: 7,  name: "Tailwind CSS",     icon: SiTailwindcss,experience: "1 Year" },
    { id: 8,  name: "Vite",             icon: SiVite,       experience: "1 Year" },
    { id: 9,  name: "Node.js",          icon: FaNodeJs,     experience: "4 Months" },
    { id: 10, name: "Git",              icon: FaGitAlt,     experience: "1 Year" },
    { id: 11, name: "Vercel",           icon: SiVercel,     experience: "1 Year" },

    // === BUSINESS & LEADERSHIP SKILLS ===
    { id: 12, name: "CRM Management",           icon: FaDatabase,   experience: "5+ Years" },
    { id: 13, name: "B2B Sales Strategy",       icon: FaChartBar,   experience: "5+ Years" },
    { id: 14, name: "Dispute Resolution",       icon: FaShieldAlt,  experience: "5+ Years" },
    { id: 15, name: "Merchant Services",        icon: FaHandshake,  experience: "5+ Years" },
    { id: 16, name: "Operations Management",    icon: FaCogs,       experience: "5+ Years" },
    { id: 17, name: "Team Leadership",          icon: FaUsers,      experience: "5+ Years" },
    { id: 18, name: "Reputation Engineering",   icon: FaStar,       experience: "5+ Years" },
    { id: 19, name: "Client Onboarding",        icon: FaBriefcase,  experience: "5+ Years" }
  ]
};