import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, BookOpen, Languages } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import FadeIn from '../animations/FadeIn';

const Education = () => {
  const { language } = useLanguage();
  const t = (uz, en) => language === 'uz' ? uz : en;

  const education = [
    {
      degree: t("Banking and Finance bo‘yicha Diplom", "Diploma in Banking and Finance"),
      institution: t("Singapur Menejment Rivojlanish Instituti (MDIS) Toshkentda", "Management Development Institute of Singapore (MDIS) in Tashkent"),
      period: "2018 – 2022",
      icon: GraduationCap,
    },
    {
      degree: t("IT yo‘nalishidagi texnik kollej diplomi (Welding Technician)", "Technical College Certificate (IT) – Welding Technician"),
      institution: t("Pitanak Service va IT Kolleji", "Pitanak Service and IT College"),
      period: "2015 – 2018",
      icon: BookOpen,
    },
  ];

  const languages = [
    { name: "O‘zbek tili", level: t("Ona tili", "Native") },
    { name: "English", level: t("Professional (C1/C2)", "Advanced") },
    { name: "Русский", level: t("Boshlang‘ich", "Basic") },
    { name: "Türkçe", level: t("Boshlang‘ich-suhbat darajasi (A2–B1)", "Pre-Intermediate (A2–B1)") },
    { name: "Français", level: t("Boshlang‘ich", "Basic") },
  ];

  return (
    <section id="education" className="relative w-full overflow-hidden bg-[#faf9f6] py-20 sm:py-28 lg:py-32">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        {/* Header */}
        <FadeIn delay={0} duration={650} y={28}>
          <div className="mb-16 text-center">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#0f0f0f]">
              {t("Ta'lim va Tillar", "Education & Languages")}
            </h2>
            <p className="mt-4 text-lg text-[#6b6b6b]">
              {t("Doimiy o‘sish va rivojlanish", "Always learning, always growing")}
            </p>
          </div>
        </FadeIn>

        {/* Education */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {education.map((item, i) => (
            <FadeIn key={i} delay={i * 150} duration={700} y={40}>
              <motion.div
                className="h-full rounded-2xl border border-[#e0dbd0] bg-white p-8 shadow-sm hover:border-[#c8a96e]/40 hover:shadow-md transition-all"
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
              >
                <div className="mb-6 flex items-center gap-4">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#c8a96e]/10 text-[#c8a96e]">
                    <item.icon size={28} strokeWidth={1.8} />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-[#0f0f0f]">{item.degree}</h3>
                    <p className="text-[#6b6b6b]">{item.institution}</p>
                    <p className="mt-1 text-sm text-[#c8a96e]">{item.period}</p>
                  </div>
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>

        {/* Languages */}
        <FadeIn delay={400} duration={700} y={40}>
          <div className="rounded-2xl border border-[#e0dbd0] bg-white p-8">
            <h3 className="mb-8 text-2xl font-semibold text-[#0f0f0f] text-center">
              {t("Tillar", "Languages")}
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              {languages.map((lang, i) => (
                <motion.div
                  key={i}
                  className="flex flex-col items-center text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <div className="mb-3 flex h-16 w-16 items-center justify-center rounded-full bg-[#c8a96e]/10 text-[#c8a96e]">
                    <Languages size={28} strokeWidth={1.8} />
                  </div>
                  <p className="font-medium text-[#0f0f0f]">{lang.name}</p>
                  <p className="text-sm text-[#6b6b6b]">{lang.level}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
};

export default Education;