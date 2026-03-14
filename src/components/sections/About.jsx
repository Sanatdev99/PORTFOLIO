import { useState, memo } from "react";
import { motion } from "framer-motion";
import {
  Mail, MapPin, Phone, Copy, Check,
  Briefcase, GraduationCap, Code2,
  Lightbulb, Target, Award,
} from "lucide-react";
import { useLanguage } from "../../contexts/LanguageContext";
import FadeIn, { EASE } from "../animations/FadeIn";

/* ── Reusable variants (unchanged) ── */
const vFadeUp = {
  hidden:  { opacity: 0, y: 22 },
  visible: (delay = 0) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1], delay },
  }),
};

const vStaggerWrap = (stagger = 0.08, delay = 0) => ({
  hidden:  {},
  visible: { transition: { staggerChildren: stagger, delayChildren: delay } },
});

const vStaggerChild = {
  hidden:  { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
};

const vSlideRight = {
  hidden:  { opacity: 0, x: -20 },
  visible: (delay = 0) => ({
    opacity: 1, x: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1], delay },
  }),
};

const vScaleIn = {
  hidden:  { opacity: 0, scale: 0.88, y: 16 },
  visible: (delay = 0) => ({
    opacity: 1, scale: 1, y: 0,
    transition: { duration: 0.55, ease: [0.34, 1.56, 0.64, 1], delay },
  }),
};

const hLift   = { y: -4, transition: { duration: 0.3, ease: [0.34, 1.56, 0.64, 1] } };
const hLiftSm = { y: -2, transition: { duration: 0.25, ease: [0.34, 1.56, 0.64, 1] } };

const VP = { once: false, amount: 0.15 };
const VP_SM = { once: false, amount: 0.08 };

/* ══════════════════════════════════════════════
   MAIN — UPDATED FOR SANAT ABDALOV
══════════════════════════════════════════════ */
export default function About() {
  const { language } = useLanguage();
  const uz = language === "uz";
  const t  = (u, e) => uz ? u : e;

  const [copied, setCopied] = useState(false);

  // ── Real bio from your resume (bilingual) ──
  const bio = [
    t(
      "Men natijaga yo‘naltirilgan Frontend Developer bo‘lib, AQSh avto-transport sohasida 5+ yillik rahbarlik va operatsion tajribaga egaman. 2025-yil mart oyidan to‘liq vaqtli veb-ishlab chiqishga o‘tdim va React, TypeScript, TailwindCSS yordamida tez, ishonchli va foydalanuvchiga yo‘naltirilgan ilovalar yarataman.",
      "I'm a results-oriented Frontend Developer with over five years of leadership experience in the US auto-transportation industry. Since transitioning full-time into web development in March 2025, I specialize in building fast, scalable, and trust-focused applications using React, TypeScript, and TailwindCSS."
    ),
    t(
      "Biznes va texnologiya o‘rtasidagi ko‘prik bo‘la olaman — mijozlar muammolarini hal qilish, ishonchni oshirish va real natijalarga erishish uchun kod yozaman.",
      "My cross-functional experience allows me to bridge the gap between technical execution and business strategy. I'm a disciplined, fast learner with a deep drive to craft reliable, user-centered solutions that solve real-world problems and reduce customer friction."
    ),
  ];

  // ── Real journey from your resume (timeline) ──
  const journey = [
    {
      year: "2020–2022",
      title: t("Sales & Operations Specialist | US Star Trucking LLC", "Sales & Operations Specialist | US Star Trucking LLC"),
      desc: t(
        "B2B sotuv konversiyasini 5% dan 20% ga oshirdim. Yuqori hajmdagi operatsiyalar va mijozlar bilan uzoq muddatli hamkorliklarni boshqardim.",
        "Increased sales conversion from 5% to 20% by educating high-stakes B2B clients. Managed high-volume operations and built long-term partnerships."
      ),
    },
    {
      year: "2022–2025",
      title: t("Co-Founder | Safe Side Transportation Inc", "Co-Founder | Safe Side Transportation Inc"),
      desc: t(
        "Kompaniya platformasini React + TailwindCSS bilan yaratdim va ishga tushirdim. Ishonch, obro‘ va mijoz tajribasiga e'tibor qaratdim.",
        "Architected and deployed the company platform using React + TailwindCSS. Focused on building trust, reputation, and seamless client onboarding."
      ),
    },
    {
      year: "2025 – Hozir",
      title: t("Full-time Frontend Developer", "Full-time Frontend Developer"),
      desc: t(
        "React, TypeScript, Next.js va TailwindCSS bilan loyihalar yarataman. Biznes tajribamni texnologiyaga birlashtirib, real qiymat keltiraman.",
        "Building modern applications with React, TypeScript, Next.js & TailwindCSS. Combining business insight with technical execution for real impact."
      ),
    },
  ];

  // ── Real values from your resume ──
  const values = [
    { Icon: Target,    title: t("Ishonch va Natija", "Trust & Results"), desc: t("Har bir loyihada mijoz ishonchini birinchi o‘ringa qo‘yaman", "Prioritize trust-building and measurable results in every project") },
    { Icon: Lightbulb, title: t("Doimiy Rivojlanish", "Continuous Growth"), desc: t("Har kuni yangi texnologiyalarni o‘rganib, yaxshilanishga intilaman", "Constantly learning new technologies and improving every day") },
    { Icon: Award,     title: t("Sifat va Professionalizm", "Quality & Professionalism"), desc: t("Clean code, best practices va pixel-perfect dizayn", "Clean code, best practices, and pixel-perfect implementation") },
    { Icon: Code2,     title: t("Biznes + Texnika", "Business + Tech"), desc: t("Operatsion tajribamni frontendga birlashtirib, haqiqiy muammolarni hal qilaman", "Bridging business operations with frontend to solve real problems") },
  ];

  // ── Expertise areas from your resume ──
  const expertise = [
    {
      title: t("Frontend Development", "Frontend Development"),
      desc: t("React, TypeScript va Next.js bilan zamonaviy SPA va SSR ilovalar yarataman", "Building modern SPA & SSR apps with React, TypeScript & Next.js"),
      tags: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
    },
    {
      title: t("Trust-Focused UI/UX", "Trust-Focused UI/UX"),
      desc: t("Ishonchni oshiradigan, mijozlarga yo‘naltirilgan interfeyslar va onboarding tajribasi", "Designing interfaces that build trust and seamless onboarding experiences"),
      tags: ["User Onboarding", "Reputation Building", "Responsive Design"],
    },
    {
      title: t("Business & Operations Insight", "Business & Operations Insight"),
      desc: t("CRM, B2B sotuv, nizolar hal qilish va operatsiyalarni boshqarish tajribasi", "CRM management, B2B sales strategy, dispute resolution & operations"),
      tags: ["CRM", "B2B Sales", "Operations Management"],
    },
  ];

  const copyPhone = async () => {
    try {
      await navigator.clipboard.writeText("+998 99 968 55 04"); // ← your real number
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  return (
    <section id="about" className="relative w-full overflow-hidden">
      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-10 lg:py-32">

        {/* HEADER */}
        <motion.div
          className="mb-16 sm:mb-20 lg:mb-24 text-center"
          variants={vStaggerWrap(0.1, 0)}
          initial="hidden"
          whileInView="visible"
          viewport={VP}
        >
          <motion.div variants={vStaggerChild} className="mb-5 flex items-center justify-center gap-3">
            <motion.div
              className="h-px bg-[#c8a96e]"
              initial={{ width: 0 }}
              whileInView={{ width: 32 }}
              viewport={VP}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            />
            <span className="ab-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#c8a96e]">
              {t("Men Haqimda", "About Me")}
            </span>
            <motion.div
              className="h-px bg-[#c8a96e]"
              initial={{ width: 0 }}
              whileInView={{ width: 32 }}
              viewport={VP}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.08 }}
            />
          </motion.div>

          <motion.h2 variants={vStaggerChild} className="ab-sans mb-4"
            style={{ fontSize: "clamp(2.2rem,5vw,4rem)", fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1.08, color: "#0f0f0f" }}>
            {t("Salom, Men ", "Hello, I'm ")}
            <span style={{ background: "linear-gradient(135deg,#c8a96e 0%,#a8824a 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Sanat Abdalov
            </span>
          </motion.h2>

          <motion.p variants={vStaggerChild}
            className="ab-sans mx-auto max-w-xl text-base leading-relaxed text-[#6b6b6b] sm:text-lg">
            {t("Frontend Developer | Operations & Sales Specialist", "Frontend Developer | Operations & Sales Specialist")}
          </motion.p>
        </motion.div>

        {/* MAIN GRID */}
        <div className="grid gap-6 lg:grid-cols-2 lg:gap-10 mb-16 sm:mb-20">

          {/* LEFT — Bio + Contact */}
          <div className="flex flex-col gap-5">

            {/* Bio */}
            <FadeIn delay={0} duration={650} y={28} ease={EASE.smooth} once={false} threshold={0.06}>
              <motion.div className="ab-card relative overflow-hidden rounded-2xl p-6 sm:p-8" whileHover={hLift}>
                <div aria-hidden className="ab-shine" />
                <GoldTopBar />
                <CardHead icon={<Briefcase size={16} strokeWidth={1.8} className="text-white" />}>
                  {t("Mening Hikoyam", "My Story")}
                </CardHead>
                <motion.div
                  className="space-y-4 text-sm leading-[1.8] text-[#5a5a5a] sm:text-[15px]"
                  variants={vStaggerWrap(0.12, 0.1)}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VP_SM}
                >
                  {bio.map((p, i) => (
                    <motion.p key={i} variants={vStaggerChild}>{p}</motion.p>
                  ))}
                </motion.div>
              </motion.div>
            </FadeIn>

            {/* Contact */}
            <FadeIn delay={110} duration={650} y={28} ease={EASE.smooth} once={false} threshold={0.06}>
              <motion.div className="ab-card relative overflow-hidden rounded-2xl p-6 sm:p-8" whileHover={hLift}>
                <div aria-hidden className="ab-shine" />
                <CardHead icon={<Mail size={16} strokeWidth={1.8} className="text-white" />}>
                  {t("Bog'lanish", "Contact")}
                </CardHead>
                <motion.div
                  className="space-y-5"
                  variants={vStaggerWrap(0.1, 0.05)}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VP_SM}
                >
                  <motion.div variants={vStaggerChild}>
                    <ContactRow icon={<Mail size={14} strokeWidth={1.8} className="text-[#c8a96e]" />} label="Email">
                      <a href="mailto:sanatabdalov19@gmail.com"
                        className="ab-sans break-all text-sm font-medium text-[#0f0f0f] transition-colors hover:text-[#c8a96e] sm:text-base">
                        sanatabdalov19@gmail.com
                      </a>
                    </ContactRow>
                  </motion.div>
                  <motion.div variants={vStaggerChild}>
                    <ContactRow icon={<Phone size={14} strokeWidth={1.8} className="text-[#c8a96e]" />} label={t("Telefon", "Phone")}>
                      <div className="flex items-center gap-2.5">
                        <a href="tel:+998999685504"
                          className="ab-sans text-sm font-medium text-[#0f0f0f] transition-colors hover:text-[#c8a96e] sm:text-base">
                          +998 99 968 55 04
                        </a>
                        <motion.button
                          onClick={copyPhone}
                          className="cursor-pointer flex h-7 w-7 items-center justify-center rounded-lg border border-[#e0dbd0] bg-[#f6f2ec]"
                          whileHover={{ scale: 1.12, borderColor: "rgba(200,169,110,0.5)" }}
                          whileTap={{ scale: 0.9 }}
                        >
                          {copied ? <Check size={12} className="text-emerald-500" /> : <Copy size={12} className="text-[#9a9a9a]" />}
                        </motion.button>
                      </div>
                    </ContactRow>
                  </motion.div>
                  <motion.div variants={vStaggerChild}>
                    <ContactRow icon={<MapPin size={14} strokeWidth={1.8} className="text-[#c8a96e]" />} label={t("Joylashuv", "Location")}>
                      <span className="ab-sans text-sm font-medium text-[#0f0f0f] sm:text-base">
                        Tashkent, Uzbekistan
                      </span>
                    </ContactRow>
                  </motion.div>
                </motion.div>
              </motion.div>
            </FadeIn>
          </div>

          {/* RIGHT — Journey */}
          <FadeIn delay={70} duration={680} y={28} ease={EASE.smooth} once={false} threshold={0.06}>
            <motion.div className="ab-card relative overflow-hidden rounded-2xl p-6 sm:p-8 h-full" whileHover={hLiftSm}>
              <div aria-hidden className="ab-shine" />
              <CardHead icon={<GraduationCap size={16} strokeWidth={1.8} className="text-white" />}>
                {t("Mening Yo'lim", "My Journey")}
              </CardHead>

              <div className="relative">
                <motion.div
                  className="absolute left-[19px] top-5 w-px"
                  initial={{ height: 0 }}
                  whileInView={{ height: "calc(100% - 28px)" }}
                  viewport={VP_SM}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
                  style={{ background: "linear-gradient(to bottom,#c8a96e 0%,rgba(200,169,110,0.15) 100%)" }}
                />

                <motion.div
                  className="space-y-0"
                  variants={vStaggerWrap(0.14, 0.15)}
                  initial="hidden"
                  whileInView="visible"
                  viewport={VP_SM}
                >
                  {journey.map((step, i) => (
                    <motion.div
                      key={i}
                      className="relative flex gap-5 pb-8 last:pb-0"
                      variants={vSlideRight}
                      custom={i * 0.08}
                      whileHover={{ x: 5 }}
                    >
                      <div className="relative z-10 flex-shrink-0 mt-0.5">
                        <motion.div
                          className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#c8a96e]"
                          style={{ background: "#faf9f6", boxShadow: "0 0 0 4px rgba(200,169,110,0.10)" }}
                          whileHover={{ scale: 1.12, boxShadow: "0 0 0 6px rgba(200,169,110,0.18)" }}
                        >
                          <span className="ab-mono text-[11px] font-bold text-[#c8a96e]">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                        </motion.div>
                      </div>
                      <div className="flex-1 pt-1.5">
                        <span className="ab-mono mb-1 block text-[11px] font-semibold tracking-[0.12em] uppercase text-[#c8a96e]">
                          {step.year}
                        </span>
                        <h4 className="ab-sans mb-1.5 text-[15px] font-bold text-[#0f0f0f] sm:text-base">
                          {step.title}
                        </h4>
                        <p className="ab-sans text-[13px] leading-relaxed text-[#6b6b6b] sm:text-sm">
                          {step.desc}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </motion.div>
          </FadeIn>
        </div>

        {/* VALUES */}
        <FadeIn delay={0} duration={500} y={14} ease={EASE.smooth} once={false} threshold={0.1}>
          <AbSectionLabel>{t("Qadriyatlarim", "My Values")}</AbSectionLabel>
        </FadeIn>

        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-16 sm:mb-20">
          {values.map(({ Icon, title, desc }, i) => (
            <FadeIn key={i} delay={i * 80} duration={560} y={22} scale={0.93} ease={EASE.spring} once={false} threshold={0.06}>
              <motion.div className="ab-card value-card relative overflow-hidden rounded-2xl p-5 sm:p-6 h-full" whileHover={{ y: -5 }}>
                <div aria-hidden className="ab-shine" />
                <div aria-hidden className="value-glow absolute -bottom-4 -right-4 h-20 w-20 rounded-full opacity-0" style={{ background: "rgba(200,169,110,0.18)", filter: "blur(24px)" }} />
                <motion.span className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#0f0f0f]" whileHover={{ rotate: -8, scale: 1.1 }}>
                  <Icon size={16} strokeWidth={1.8} className="text-white" />
                </motion.span>
                <h4 className="ab-sans mb-2 text-sm font-bold text-[#0f0f0f] sm:text-[15px]">{title}</h4>
                <p className="ab-sans text-[12px] leading-relaxed text-[#6b6b6b] sm:text-[13px]">{desc}</p>
              </motion.div>
            </FadeIn>
          ))}
        </div>

        {/* EXPERTISE */}
        <FadeIn delay={0} duration={500} y={14} ease={EASE.smooth} once={false} threshold={0.1}>
          <AbSectionLabel>{t("Nima Qilaman", "What I Do")}</AbSectionLabel>
        </FadeIn>

        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
          {expertise.map((item, i) => (
            <FadeIn key={i} delay={i * 95} duration={640} y={26} ease={EASE.smooth} once={false} threshold={0.06}>
              <motion.div className="ab-card expertise-card relative overflow-hidden rounded-2xl p-6 sm:p-8 h-full" whileHover={{ y: -4 }}>
                <div aria-hidden className="ab-shine" />
                <div aria-hidden className="expertise-line absolute inset-x-0 top-0 h-[2px] rounded-t-2xl" />
                <h4 className="ab-sans mb-3 text-base font-bold text-[#0f0f0f] sm:text-lg">{item.title}</h4>
                <p className="ab-sans mb-5 text-sm leading-relaxed text-[#6b6b6b]">{item.desc}</p>
                <motion.div className="flex flex-wrap gap-2" variants={vStaggerWrap(0.07, 0.1)} initial="hidden" whileInView="visible" viewport={VP_SM}>
                  {item.tags.map(tag => (
                    <motion.span
                      key={tag}
                      variants={vScaleIn}
                      className="ab-mono rounded-lg border border-[#e0dbd0] bg-white/60 px-2.5 py-1 text-[11px] font-medium text-[#5a5a5a] transition-colors duration-200 hover:border-[#c8a96e]/40 hover:text-[#0f0f0f]"
                      whileHover={{ scale: 1.06, y: -1 }}
                    >
                      {tag}
                    </motion.span>
                  ))}
                </motion.div>
              </motion.div>
            </FadeIn>
          ))}
        </div>

      </div>

      {/* Style (unchanged) */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;600;700;800&family=DM+Mono:wght@400;500&display=swap');

        .ab-sans { font-family: 'DM Sans', system-ui, sans-serif; }
        .ab-mono { font-family: 'DM Mono', monospace; }

        .ab-card {
          background: #ffffff;
          border: 1px solid rgba(224,219,208,0.9);
          box-shadow: 0 2px 16px rgba(0,0,0,0.04), inset 0 1px 0 rgba(255,255,255,0.95);
          transition: border-color .3s, box-shadow .35s;
        }
        .ab-card:hover {
          border-color: rgba(200,169,110,0.4);
          box-shadow: 0 12px 40px rgba(200,169,110,0.12), inset 0 1px 0 rgba(255,255,255,0.95);
        }

        .ab-shine {
          position: absolute; inset: 0; pointer-events: none; z-index: 0;
          background: linear-gradient(105deg,transparent 35%,rgba(255,255,255,0.55) 50%,transparent 65%);
          background-size: 250% 100%; background-position: -100% 0;
          transition: background-position .7s ease;
        }
        .ab-card:hover .ab-shine { background-position: 200% 0; }

        .value-card:hover .value-glow { opacity: 1 !important; transition: opacity .35s; }

        .expertise-line {
          background: linear-gradient(90deg,#c8a96e,#a8824a,transparent);
          opacity: 0; transition: opacity .35s;
        }
        .expertise-card:hover .expertise-line { opacity: 1; }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after { animation-duration:.01ms !important; transition-duration:.01ms !important; }
        }
      `}</style>
    </section>
  );
}

/* Helpers (unchanged) */
const GoldTopBar = () => (
  <div aria-hidden className="absolute inset-x-0 top-0 h-[2px] rounded-t-2xl"
    style={{ background: "linear-gradient(90deg,#c8a96e,#a8824a,transparent)" }} />
);

const CardHead = memo(({ icon, children }) => (
  <div className="relative z-10 mb-5 flex items-center gap-3">
    <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-[#0f0f0f]">
      {icon}
    </span>
    <h3 className="ab-sans text-[17px] font-bold text-[#0f0f0f] sm:text-lg"
      style={{ letterSpacing: "-0.02em" }}>
      {children}
    </h3>
  </div>
));

const ContactRow = memo(({ icon, label, children }) => (
  <div className="flex items-start gap-3">
    <span className="mt-0.5 flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg border border-[#e0dbd0] bg-[#f6f2ec]">
      {icon}
    </span>
    <div>
      <p className="ab-mono mb-0.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-[#9a9a9a]">
        {label}
      </p>
      {children}
    </div>
  </div>
));

const AbSectionLabel = memo(({ children }) => (
  <div className="flex items-center gap-4">
    <span
      className="ab-mono inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.15em] text-[#c8a96e]"
      style={{ borderColor: "rgba(200,169,110,0.28)", background: "rgba(200,169,110,0.07)" }}
    >
      {children}
    </span>
    <div className="h-px flex-1"
      style={{ background: "linear-gradient(90deg,rgba(200,169,110,0.35),transparent)" }} />
  </div>
));