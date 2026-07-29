"use client";

import Image from "next/image";
import { ArrowDownLeft } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

const features = [
  {
    icon: "◉",
    title: "Görünmeyeni Görün",
    description:
      "Shadow, zombie ve orphan API'leri otomatik tespit ederek görünmeyen saldırı yüzeylerini ortadan kaldırın.",
  },
  {
    icon: "✦",
    title: "Gelişmiş Zeka ile Koruma",
    description:
      "AI destekli tehdit skorlama ile riskleri önceden algılayın ve proaktif önlemler alın.",
  },
  {
    icon: "◎",
    title: "False Positive'siz Tecrübe",
    description:
      "Yanlış alarm üretmeyen güvenilir analiz altyapısı, sizi gereksiz bildirimlerden kurtarır.",
  },
  {
    icon: "⚡",
    title: "Yüksek Performanslı Mimari",
    description:
      "API trafiğini yavaşlatmadan, gecikmesiz kesintisiz koruma sağlar.",
  },
  {
    icon: "◌",
    title: "Tam Entegrasyon",
    description:
      "SIEM, WAF, Gateway, Jira, Slack, Teams, Email gibi sistemlerle sorunsuz çalışır, API güvenliğinizi tek bir ekosistemde yönetmenize olanak tanır.",
  },
];

function FeatureCard({
  icon,
  title,
  description,
  index,
}: {
  icon: string;
  title: string;
  description: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group h-full"
    >
      <div className="relative flex h-full min-h-[320px] flex-col overflow-hidden rounded-[32px] border border-cyan-300/20 bg-[linear-gradient(180deg,rgba(18,26,61,0.95)_0%,rgba(8,14,34,0.96)_100%)] p-8 shadow-[0_0_30px_rgba(34,211,238,0.08)] transition-all duration-500 hover:scale-[1.02] hover:border-cyan-300/40 hover:shadow-[0_0_50px_rgba(34,211,238,0.2)]">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-cyan-400/5 blur-2xl transition-all duration-500 group-hover:bg-cyan-400/10" />
        
        <div className="relative mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5 transition-all duration-300 group-hover:scale-110 group-hover:border-cyan-300/30 group-hover:bg-cyan-400/10">
          <span className="text-4xl text-[#6CFFB8] transition-all duration-300 group-hover:scale-110">{icon}</span>
        </div>
        
        <h3 className="relative min-h-[88px] text-2xl font-bold leading-tight text-white transition-colors duration-300 group-hover:text-cyan-100">
          {title}
        </h3>
        
        <p className="relative mt-6 min-h-[96px] text-base leading-7 text-white/75 transition-colors duration-300 group-hover:text-white/85">
          {description}
        </p>
        
        <div className="relative mt-auto pt-8">
          <div className="h-1 w-full overflow-hidden rounded-full bg-white/5">
            <div className="h-full w-0 rounded-full bg-linear-to-r from-cyan-300 via-cyan-200 to-fuchsia-300 transition-all duration-700 group-hover:w-full" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function NedenApifortFullSection() {
  return (
    <>
      {/* Bölüm 1: Intro */}
      <section
        id="neden-apifort"
        className="relative overflow-hidden bg-[#040816] px-6 py-24 text-white md:px-10 lg:px-16"
      >
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.08),transparent_30%),linear-gradient(to_bottom,#040816,#05102a,#040816)]" />
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(rgba(255,255,255,0.7)_1px,transparent_1px)] bg-size-[28px_28px]" />
          <div className="absolute left-[10%] top-[15%] h-72 w-72 animate-pulse rounded-full bg-cyan-400/10 blur-3xl" />
          <div className="absolute right-[10%] bottom-[15%] h-80 w-80 animate-pulse rounded-full bg-fuchsia-500/10 blur-3xl" style={{ animationDelay: '1s' }} />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mb-20 text-center"
          >
            <p className="mb-5 text-sm font-semibold uppercase tracking-[0.35em] text-[#6CFFB8]">
              NEDEN APIFORT?
            </p>
            <h2 className="mx-auto max-w-5xl text-4xl font-bold leading-tight text-white md:text-5xl">
              API Güvenliğinde Yeni Standart: APIFORT
            </h2>
          </motion.div>

          <div className="mb-24 grid items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <p className="text-base leading-8 text-white/80 md:text-lg md:leading-9">
                Geleneksel çözümler API güvenliğini sadece yüzeyde ele alırken,
                APIFORT modern tehditlere karşı derinlemesine koruma sunar.
                Yerli teknoloji ile geliştirilmiş, AI destekli tehdit skorlama,
                otomatik API keşfi, davranışsal analiz ve gerçek zamanlı tehdit
                algılama özellikleriyle API güvenliğini bir adım ileriye
                taşıyoruz. %100 yerli çözümümüz, global standartlarla uyumlu
                olup sizi her açıdan güvende tutar.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex justify-center lg:justify-end"
            >
              <div className="group relative overflow-hidden rounded-[28px] border border-cyan-400/20 bg-white/5 p-2 shadow-[0_0_50px_rgba(34,211,238,0.12)] transition-all duration-500 hover:scale-105 hover:border-cyan-400/40 hover:shadow-[0_0_80px_rgba(34,211,238,0.25)]">
                <div className="absolute inset-0 bg-linear-to-br from-cyan-400/5 to-fuchsia-500/5 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <Image
                  src="/apifort-favicon.svg"
                  alt="API güvenliği görseli"
                  width={520}
                  height={390}
                  className="relative h-auto w-full max-w-[520px] rounded-[24px] object-contain transition-transform duration-500 group-hover:scale-105"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Bölüm 2: Bizi Farklı Kılanlar */}
      <section className="relative overflow-hidden bg-[#06111b] px-6 py-24 text-white md:px-10 lg:px-16">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#06111b_0%,#07131f_35%,#06111b_100%)]" />
          <div className="absolute left-[8%] top-[8%] h-64 w-64 animate-pulse rounded-full bg-fuchsia-500/20 blur-3xl" />
          <div className="absolute right-[10%] top-[10%] h-72 w-72 animate-pulse rounded-full bg-cyan-400/20 blur-3xl" style={{ animationDelay: '0.5s' }} />
          <div className="absolute left-[18%] bottom-[12%] h-72 w-72 animate-pulse rounded-full bg-blue-500/10 blur-3xl" style={{ animationDelay: '1.5s' }} />
          <div className="absolute right-[12%] bottom-[8%] h-72 w-72 animate-pulse rounded-full bg-violet-500/10 blur-3xl" style={{ animationDelay: '2s' }} />
          <div className="absolute inset-0 opacity-45 bg-[radial-gradient(rgba(255,255,255,0.85)_1px,transparent_1px)] bg-size-[28px_28px]" />
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(rgba(34,211,238,0.8)_1px,transparent_1px)] bg-size-[120px_120px]" />
          <div className="absolute right-[9%] top-[18%] h-[320px] w-[320px] rounded-full border border-cyan-300/10" />
          <div className="absolute right-[11%] top-[20%] h-[260px] w-[260px] rounded-full border border-cyan-300/10" />
          <div className="absolute right-[13%] top-[22%] h-[200px] w-[200px] rounded-full border border-cyan-300/10" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
          >
            <h2 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
              Bizi{" "}
              <span className="bg-linear-to-r from-white to-cyan-300 bg-clip-text text-transparent">
                Farklı Kılanlar
              </span>
            </h2>
            <div className="mx-auto mt-6 h-px w-80 max-w-full bg-linear-to-r from-transparent via-cyan-300 to-transparent shadow-[0_0_28px_rgba(34,211,238,0.85)]" />
          </motion.div>

          <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
            {features.map((feature, index) => (
              <FeatureCard
                key={feature.title}
                icon={feature.icon}
                title={feature.title}
                description={feature.description}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Bölüm 3: Şeffaf ve Korunaklı */}
      <section className="relative overflow-hidden bg-[#040816] px-6 py-24 text-white md:px-10 lg:px-16">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.08),transparent_30%),linear-gradient(to_bottom,#040816,#05102a,#040816)]" />
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(rgba(255,255,255,0.7)_1px,transparent_1px)] bg-size-[28px_28px]" />
          <div className="absolute left-[10%] top-[15%] h-72 w-72 animate-pulse rounded-full bg-cyan-400/10 blur-3xl" />
          <div className="absolute right-[10%] bottom-[15%] h-80 w-80 animate-pulse rounded-full bg-fuchsia-500/10 blur-3xl" style={{ animationDelay: '1s' }} />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative z-10 mx-auto max-w-6xl text-center"
        >
          <h2 className="mb-10 text-3xl font-bold leading-tight text-white md:text-5xl">
            APIFORT: API Güvenliğiniz Şeffaf ve Korunaklı
          </h2>
          <p className="mx-auto max-w-5xl text-lg leading-9 text-white/80 md:text-xl md:leading-10">
            Yerli mühendislik gücüyle, her türlü API güvenliği ihtiyacınızı
            hızlı ve etkili bir şekilde çözüme kavuşturuyoruz. Yerel destek
            ekibimiz, zaman farkı veya dil engeli olmaksızın, hızlı ve verimli
            çözümler sunar.
          </p>
          <motion.p
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-20 text-xl font-semibold text-white md:text-3xl"
          >
            Küresel tehditlere karşı hızlı ve yerli yanıt.
          </motion.p>
        </motion.div>
      </section>

      {/* Bölüm 4: CTA */}
      <section className="relative overflow-hidden bg-[#06111b] px-6 py-20 text-white md:px-10 lg:px-16">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.08),transparent_30%),linear-gradient(to_bottom,#06111b,#07131f,#06111b)]" />
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(rgba(255,255,255,0.7)_1px,transparent_1px)] bg-size-[28px_28px]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="group relative overflow-hidden rounded-[42px] bg-linear-to-r from-[#b78cff] via-[#8f7bff] to-[#4f46e5] px-8 py-20 text-center shadow-[0_0_60px_rgba(139,92,246,0.3)] transition-all duration-500 hover:scale-[1.01] hover:shadow-[0_0_100px_rgba(139,92,246,0.5)] md:px-16"
          >
            <div className="absolute inset-0 opacity-30">
              <div className="absolute -left-10 top-10 h-40 w-[420px] rounded-full bg-white/20 blur-3xl" />
              <div className="absolute right-0 top-0 h-56 w-[520px] rounded-full bg-indigo-900/30 blur-3xl" />
              <div className="absolute bottom-0 left-0 h-40 w-full bg-[radial-gradient(circle_at_20%_100%,rgba(255,255,255,0.18),transparent_35%),radial-gradient(circle_at_60%_100%,rgba(99,102,241,0.28),transparent_30%),radial-gradient(circle_at_90%_100%,rgba(49,46,129,0.35),transparent_30%)]" />
            </div>

            <div className="relative z-10 mx-auto max-w-5xl">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="mb-6 text-3xl font-bold leading-tight text-white md:text-5xl"
              >
                ApiFort entegrasyonunuzu hemen gerçekleştirelim!
              </motion.h2>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="mx-auto max-w-4xl text-lg font-semibold leading-8 text-white/95 md:text-xl"
              >
                API güvenliğinizi en üst seviyeye çıkarmak için hemen iletişime
                geçin!
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="mt-10"
              >
                <Link
                  href="#contact"
                  className="group/btn inline-flex items-center gap-3 rounded-full bg-[#7DFFC8] px-10 py-4 text-base font-semibold text-[#0b1020] shadow-[0_0_30px_rgba(125,255,200,0.4)] transition-all duration-300 hover:scale-105 hover:bg-[#6CFFB8] hover:shadow-[0_0_50px_rgba(125,255,200,0.6)] md:text-lg"
                >
                  Demo Talep Et
                  <ArrowDownLeft className="h-5 w-5 transition-transform duration-300 group-hover/btn:translate-x-1 group-hover/btn:translate-y-1" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
