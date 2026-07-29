import Link from "next/link";
import { ArrowUpRight, Star } from "lucide-react";

export default function GartnerBanner() {
  return (
    <section className="relative overflow-hidden bg-[#040816] px-6 py-20 text-white md:px-10 lg:px-16">
      <div className="mx-auto max-w-7xl">
        <div className="relative overflow-hidden rounded-[34px] border border-cyan-300/20 bg-[linear-gradient(90deg,rgba(122,58,255,0.28)_0%,rgba(28,42,120,0.42)_42%,rgba(0,212,255,0.18)_100%)] p-px shadow-[0_0_40px_rgba(45,212,255,0.12)]">
          <div className="relative overflow-hidden rounded-[33px] bg-[linear-gradient(90deg,#20114b_0%,#07194d_45%,#072e4f_100%)] px-8 py-10 md:px-12 md:py-12">
            {/* Arka plan efektleri */}
            <div className="absolute inset-0">
              <div className="absolute -left-10 top-10 h-40 w-40 rounded-full bg-fuchsia-500/20 blur-3xl" />
              <div className="absolute left-[18%] top-[58%] h-24 w-24 rounded-full bg-violet-400/20 blur-2xl" />
              <div className="absolute right-[12%] top-0 h-48 w-48 rounded-full bg-cyan-400/20 blur-3xl" />
              <div className="absolute right-[-40px] top-1/2 h-64 w-64 -translate-y-1/2 rounded-full bg-cyan-400/10 blur-3xl" />
              
              {/* Üst parlayan çizgi */}
              <div className="absolute left-0 top-0 h-px w-full bg-linear-to-r from-fuchsia-400/40 via-cyan-300/70 to-cyan-200/50" />
              <div className="absolute left-1/2 top-0 h-8 w-24 -translate-x-1/2 rounded-full bg-cyan-300/50 blur-2xl" />
              
              {/* Sağ üst dekoratif halkalar */}
              <div className="absolute right-24 top-8 h-20 w-20 rounded-full border border-cyan-300/10" />
              <div className="absolute right-20 top-4 h-32 w-32 rounded-full border border-cyan-300/10" />
              <div className="absolute right-16 top-0 h-44 w-44 rounded-full border border-cyan-300/10" />
              
              {/* Nokta grid */}
              <div className="absolute right-10 top-16 grid grid-cols-4 gap-2 opacity-20">
                {Array.from({ length: 16 }).map((_, i) => (
                  <span key={i} className="h-1.5 w-1.5 rounded-full bg-cyan-200" />
                ))}
              </div>
            </div>

            {/* İçerik */}
            <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.15fr_0.7fr_0.5fr]">
              {/* Sol - Ana içerik */}
              <div>
                <p className="mb-4 text-[18px] font-medium text-[#2ff7b8] md:text-[20px]">
                  Api Güvenliğinde Yeni Bir Referans
                </p>
                <h2 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight text-white md:text-4xl">
                  ApiFort Gartner Peer Insights&apos;ta!
                </h2>
                <p className="mt-4 max-w-xl text-base leading-7 text-white/75 md:text-lg">
                  Müşterilerimizin deneyimleri, güvenliğin geleceğini şekillendiriyor.
                </p>
                
                {/* Özellik badge */}
                <div className="mt-8 flex flex-wrap items-center gap-4 text-white/90">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-violet-300/25 bg-violet-400/10 shadow-[0_0_20px_rgba(168,85,247,0.16)]">
                    <Star className="h-5 w-5 text-white" />
                  </div>
                  <p className="text-lg font-medium tracking-tight">
                    Gerçek Kullanıcılar. Gerçek Deneyimler. Gerçek Değer.
                  </p>
                </div>
              </div>

              {/* Orta - Gartner logo */}
              <div className="relative lg:px-6">
                <div className="absolute left-0 top-1/2 hidden h-28 w-px -translate-y-1/2 bg-linear-to-b from-transparent via-cyan-300/35 to-transparent lg:block" />
                
                <div className="text-center lg:text-left">
                  <p className="text-4xl font-bold tracking-tight text-white">
                    Gartner<span className="align-super text-sm">®</span>
                  </p>
                  <p className="mt-1 text-4xl font-light tracking-tight text-white">
                    Peer{" "}
                    <span className="bg-linear-to-r from-cyan-300 to-[#2ff7b8] bg-clip-text text-transparent">
                      Insights
                    </span>
                    <span className="align-super text-sm text-white">™</span>
                  </p>
                  <p className="mt-8 max-w-sm text-base leading-7 text-white/75 md:text-lg">
                    API Güvenliği kategorisinde değerlendirmelerimizi inceleyin
                  </p>
                  <div className="mt-2 text-2xl text-[#2ff7b8]">→</div>
                </div>
              </div>

              {/* Sağ - CTA Button */}
              <div className="flex justify-center lg:justify-end">
                <Link
                  href="#contact"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#3ef08f] px-9 py-5 text-lg font-medium text-[#062031] shadow-[0_0_35px_rgba(62,240,143,0.28)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_0_45px_rgba(62,240,143,0.4)]"
                >
                  Bize Ulaşın
                  <ArrowUpRight className="h-5 w-5 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
