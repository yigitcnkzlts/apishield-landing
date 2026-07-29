"use client";

import { motion } from "framer-motion";
import { ShieldCheck, BrainCircuit, Shield, Zap } from "lucide-react";

const badges = [
  { text: "Yapay Zeka Destekli", icon: BrainCircuit },
  { text: "Yerli Teknoloji", icon: Shield },
  { text: "En Hızlı Çözüm", icon: Zap },
];

export default function HeroSection() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#040816] px-6 pt-28 pb-20 text-white md:px-10 lg:px-16">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.18),transparent_22%),radial-gradient(circle_at_18%_18%,rgba(168,85,247,0.14),transparent_18%),radial-gradient(circle_at_82%_20%,rgba(34,211,238,0.10),transparent_18%),linear-gradient(to_bottom,#040816_0%,#061120_42%,#040816_100%)]" />

        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(rgba(255,255,255,0.75)_1px,transparent_1px)] bg-size-[26px_26px]" />

        <div className="absolute left-0 top-0 h-full w-[32%] opacity-40">
          <svg
            viewBox="0 0 600 900"
            className="h-full w-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g stroke="rgba(34,211,238,0.35)" strokeWidth="1.4">
              <path d="M30 760C120 690 170 610 220 520C260 450 310 380 390 330C455 290 520 250 585 170" />
              <path d="M0 860C90 760 150 700 230 610C300 530 350 430 470 350" />
              <path d="M110 160L230 230L170 340L320 420L260 560L370 640" />
              <path d="M80 300L180 260L260 330L350 290L430 350L520 310" />
            </g>
            <g fill="rgba(34,211,238,0.95)">
              <circle cx="110" cy="160" r="4" />
              <circle cx="230" cy="230" r="4" />
              <circle cx="170" cy="340" r="4" />
              <circle cx="320" cy="420" r="4" />
              <circle cx="260" cy="560" r="4" />
              <circle cx="370" cy="640" r="4" />
              <circle cx="80" cy="300" r="4" />
              <circle cx="180" cy="260" r="4" />
              <circle cx="350" cy="290" r="4" />
              <circle cx="520" cy="310" r="4" />
            </g>
          </svg>
        </div>

        <div className="absolute right-0 top-0 h-full w-[32%] opacity-40">
          <svg
            viewBox="0 0 600 900"
            className="h-full w-full"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <g stroke="rgba(168,85,247,0.32)" strokeWidth="1.4">
              <path d="M15 180C120 240 190 280 260 360C340 450 410 520 560 610" />
              <path d="M60 120L180 180L240 290L360 360L430 470L540 520" />
              <path d="M40 340L150 300L240 360L320 320L420 390L560 350" />
              <path d="M70 760C170 700 260 650 330 590C420 510 470 430 600 360" />
            </g>
            <g fill="rgba(168,85,247,0.95)">
              <circle cx="60" cy="120" r="4" />
              <circle cx="180" cy="180" r="4" />
              <circle cx="240" cy="290" r="4" />
              <circle cx="360" cy="360" r="4" />
              <circle cx="430" cy="470" r="4" />
              <circle cx="540" cy="520" r="4" />
              <circle cx="40" cy="340" r="4" />
              <circle cx="150" cy="300" r="4" />
              <circle cx="320" cy="320" r="4" />
              <circle cx="560" cy="350" r="4" />
            </g>
          </svg>
        </div>

        <div className="absolute inset-x-0 bottom-0 h-48 bg-[radial-gradient(ellipse_at_center,rgba(34,211,238,0.24),transparent_58%)]" />

        <div className="absolute inset-x-0 bottom-0 h-40 opacity-20 bg-[linear-gradient(rgba(34,211,238,0.18)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.18)_1px,transparent_1px)] bg-size-[54px_54px]" />

        <div className="absolute left-[10%] top-[18%] h-72 w-72 rounded-full bg-fuchsia-500/10 blur-3xl" />
        <div className="absolute right-[8%] top-[16%] h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="absolute left-1/2 top-[55%] h-72 w-[40%] -translate-x-1/2 rounded-full bg-cyan-300/10 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[78vh] max-w-7xl flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 18, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.55 }}
          className="mb-8 inline-flex items-center gap-3 rounded-full border border-cyan-300/25 bg-cyan-400/5 px-5 py-3 backdrop-blur-xl shadow-[0_0_24px_rgba(34,211,238,0.12)]"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full border border-cyan-300/20 bg-cyan-400/10">
            <ShieldCheck className="h-5 w-5 text-cyan-300" />
          </div>
          <span className="text-2xl font-semibold text-white">ApiFort</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 42, filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.85, delay: 0.12 }}
          className="max-w-6xl text-4xl font-extrabold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[64px]"
        >
          Modern API Güvenliği İçin
          <span className="mt-3 block bg-linear-to-r from-cyan-200 via-cyan-300 to-white bg-clip-text text-transparent">
            Yeni Nesil Çözüm
          </span>
        </motion.h1>

        <motion.div
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: 0.14,
                delayChildren: 0.48,
              },
            },
          }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          {badges.map((badge) => {
            const Icon = badge.icon;

            return (
              <motion.div
                key={badge.text}
                variants={{
                  hidden: { opacity: 0, y: 18, scale: 0.96 },
                  show: { opacity: 1, y: 0, scale: 1 },
                }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-3 rounded-full border border-cyan-300/20 bg-white/5 px-6 py-3 text-base font-semibold text-white/90 backdrop-blur-md shadow-[0_0_18px_rgba(34,211,238,0.08)] transition hover:-translate-y-1 hover:border-cyan-300/40 hover:bg-cyan-400/10 hover:text-cyan-200"
              >
                <Icon className="h-5 w-5 text-cyan-300" />
                <span>{badge.text}</span>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}