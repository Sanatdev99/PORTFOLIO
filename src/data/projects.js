export const categories = {
  uz: ["Barchasi", "Frontend", "Biznes Ilovalar", "Interaktiv", "Landing Page"],
  en: ["All", "Frontend", "Business Apps", "Interactive", "Landing Pages"],
};

export const projects = {
  uz: [
    {
      id: 1,
      title: "Safe Side Transportation Platform",
      description: "AQSh avto-transport bozori uchun professional landing page va booking/so'rov tizimi. Ishonchni oshirish, mijozlarni silliq jalb qilish va yuqori bosimli bozorda raqobatchilardan ajralib turish uchun yaratilgan. Sole developer sifatida React + TailwindCSS bilan qurilgan.",
      image: "/images/safe-side.jpg", // screenshot qo'shing (masalan homepage yoki booking form)
      category: "Landing Page",
      technologies: ["React", "TypeScript", "Tailwind CSS", "Vercel"],
      demoUrl: "https://safesidetransportation.us/",
      githubUrl: "https://github.com/sanatdev99", // repo bo'lsa aniq link qo'ying
      impact: "Mijoz ishonchini oshirish + professional onboarding tajribasi"
    },
    {
      id: 2,
      title: "Cat Shop — Uy hayvonlari do'koni",
      description: "Mushuklar uchun maxsus mahsulotlar (grooming, o'yinchoqlar, to'shaklar, ovqat) e-commerce demo. Kategoriyalar bo'yicha tartiblangan, chiroyli mahsulot sahifalari va foydalanuvchi qulay interfeysi.",
      image: "/images/catshop.jpg",
      category: "Frontend",
      technologies: ["React", "Tailwind CSS"],
      demoUrl: "https://catshop-by-sanat.vercel.app/",
      githubUrl: "#", // agar repo bo'lsa qo'shing
      impact: "Kategoriyali mahsulotlar + intuitiv UI tajribasi"
    },
    {
      id: 3,
      title: "Paint App — Chizish Ilovasi",
      description: "To'liq ishlaydigan canvas dasturi: brush, eraser, shakllar (to'rtburchak, doira, chiziq, uchburchak), undo/redo, grid, zoom, clear va saqlash funksiyalari. Interaktiv UI va foydalanuvchi inputlarini boshqarish tajribasi.",
      image: "/images/paint.jpg",
      category: "Interaktiv",
      technologies: ["React", "HTML Canvas"],
      demoUrl: "https://paint-real-projects-workable-by-san.vercel.app/",
      githubUrl: "#",
      impact: "Canvas bilan real vaqt interaktivlik + toolset yaratish"
    },
    {
      id: 4,
      title: "Gradient Portfolio Demo",
      description: "Gradient dizayn bilan portfolio shabloni. Hero, about, services, testimonials va blog bo'limlari bilan tajriba loyihasi.",
      image: "/images/gradient-portfolio.jpg",
      category: "Frontend",
      technologies: ["React", "Tailwind CSS"],
      demoUrl: "https://full-gradient-portfol.vercel.app/",
      githubUrl: "#",
      impact: "Turli dizayn va layout tajribalari"
    }
  ],
  en: [
    {
      id: 1,
      title: "Safe Side Transportation Platform",
      description: "Professional landing page & booking/inquiry system for the US auto-transport market. Built to build trust, deliver seamless client onboarding, and stand out in a high-pressure industry. Sole developer using React + TailwindCSS.",
      image: "/images/safe-side.jpg",
      category: "Landing Pages",
      technologies: ["React", "TypeScript", "Tailwind CSS", "Vercel"],
      demoUrl: "https://safesidetransportation.us/",
      githubUrl: "https://github.com/sanatdev99",
      impact: "Trust-building + professional onboarding experience"
    },
    {
      id: 2,
      title: "Cat Shop — Pet Products Store",
      description: "Demo e-commerce site for cat products (grooming, toys, beds, food). Categorized listings with clean product pages and user-friendly interface.",
      image: "/images/catshop.jpg",
      category: "Frontend",
      technologies: ["React", "Tailwind CSS"],
      demoUrl: "https://catshop-by-sanat.vercel.app/",
      githubUrl: "#",
      impact: "Category-based products + intuitive UI"
    },
    {
      id: 3,
      title: "Paint App — Drawing Tool",
      description: "Fully functional canvas app with brush, eraser, shapes (rect, circle, line, triangle), undo/redo, grid, zoom, clear, and save features. Demonstrates interactive UI and user input handling.",
      image: "/images/paint.jpg",
      category: "Interactive",
      technologies: ["React", "HTML Canvas"],
      demoUrl: "https://paint-real-projects-workable-by-san.vercel.app/",
      githubUrl: "#",
      impact: "Real-time interactive canvas + toolset implementation"
    },
    {
      id: 4,
      title: "Gradient Portfolio Demo",
      description: "Gradient-themed portfolio template with hero, about, services, testimonials, and blog sections. Design experimentation project.",
      image: "/images/gradient-portfolio.jpg",
      category: "Frontend",
      technologies: ["React", "Tailwind CSS"],
      demoUrl: "https://full-gradient-portfol.vercel.app/",
      githubUrl: "#",
      impact: "Exploration of layouts and visual styles"
    }
  ]
};