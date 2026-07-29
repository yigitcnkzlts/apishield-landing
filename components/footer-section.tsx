import { ArrowUpRight, Search } from "lucide-react";
import Link from "next/link";

const corporateLinks = [
  "Neden APIFORT?",
  "API Güvenliği",
  "Çözümler",
  "Modüller",
  "Risk Scanner",
  "Hakkımızda",
];

const pageLinks = [
  "Bize Ulaşın",
  "Genel Aydınlatma Metni",
  "Gizlilik & Çerez Politikası",
  "İş Başvuru Formu",
  "Kaynaklar",
];

export default function FooterSection() {
  return (
    <section className="relative overflow-hidden bg-[#06111b] px-6 pb-16 pt-16 text-white md:px-10 lg:px-16">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.06),transparent_30%),linear-gradient(to_bottom,#06111b,#07131f,#06111b)]" />
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(rgba(255,255,255,0.7)_1px,transparent_1px)] bg-size-[28px_28px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Footer */}
        <div className="border-t border-white/10 pt-14">
          <div className="grid gap-14 lg:grid-cols-[1.3fr_0.9fr_0.9fr_0.8fr]">
            {/* Left */}
            <div>
              <div className="flex items-center gap-3.5">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-400/10 shadow-[0_0_20px_rgba(34,211,238,0.12)]">
                  <span className="text-2xl text-cyan-300">🛡</span>
                </div>
                <div>
                  <h3 className="text-3xl font-semibold tracking-tight text-white">
                    ApiFort
                  </h3>
                </div>
              </div>

              <p className="mt-6 max-w-sm text-base leading-7 text-white/70">
                ApiFort Bir Kafein Teknoloji Markasıdır
              </p>

              <p className="mt-5 text-2xl font-semibold tracking-tight text-white">
                +90 212 924 20 30
              </p>

              <Link
                href="#contact"
                className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-[#3ef08f]/30 bg-[#3ef08f]/10 px-5 py-2.5 text-base font-semibold text-[#3ef08f] transition hover:bg-[#3ef08f]/15"
              >
                Demo Talep Et
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>

            {/* Corporate */}
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-white/90">
                Kurumsal
              </h4>
              <div className="mt-6 space-y-3.5">
                {corporateLinks.map((item) => (
                  <Link
                    key={item}
                    href="#"
                    className="block text-sm text-white/70 transition hover:text-cyan-300"
                  >
                    {item}
                  </Link>
                ))}
              </div>
            </div>

            {/* Pages */}
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-white/90">
                Sayfalar
              </h4>
              <div className="mt-6 space-y-3.5">
                {pageLinks.map((item) => (
                  <Link
                    key={item}
                    href="#"
                    className="block text-sm text-white/70 transition hover:text-cyan-300"
                  >
                    {item}
                  </Link>
                ))}
              </div>
            </div>

            {/* Social */}
            <div>
              <h4 className="text-sm font-semibold uppercase tracking-[0.2em] text-white/90">
                Takip Et
              </h4>
              <div className="mt-6 flex items-center gap-4">
                <Link
                  href="#"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/85 transition hover:border-cyan-300/30 hover:text-cyan-300"
                >
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                </Link>
                <Link
                  href="#"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/85 transition hover:border-cyan-300/30 hover:text-cyan-300"
                >
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                </Link>
                <Link
                  href="#"
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/85 transition hover:border-cyan-300/30 hover:text-cyan-300"
                >
                  <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                  </svg>
                </Link>
              </div>

              <div className="mt-8 flex items-center rounded-full border border-white/10 bg-white/5 px-4 py-2.5 backdrop-blur-md">
                <input
                  type="text"
                  placeholder="Ara..."
                  className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/45"
                />
                <Search className="h-4 w-4 text-white/55" />
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 text-center md:flex-row md:text-left">
            <p className="text-xs text-white/50">
              © 2025 APİFORT • Tüm Hakları Saklıdır
            </p>
            <p className="text-xs text-white/50">
              Powered by{" "}
              <span className="font-medium text-cyan-300/70">
                KAFEİN Teknoloji
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
