import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export default function RiskScannerSection() {
  return (
    <section className="relative overflow-hidden bg-[#06111b] px-6 py-24 text-white md:px-10 lg:px-16">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.08),transparent_30%),linear-gradient(to_bottom,#06111b,#07131f,#06111b)]" />
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(rgba(255,255,255,0.7)_1px,transparent_1px)] bg-size-[28px_28px]" />
        <div className="absolute left-[10%] top-[18%] h-72 w-72 rounded-full bg-cyan-400/8 blur-3xl" />
        <div className="absolute right-[10%] top-[20%] h-80 w-80 rounded-full bg-fuchsia-500/8 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1fr_0.95fr]">
        <div className="max-w-2xl">
          <p className="text-base font-semibold uppercase tracking-wide text-[#3ef08f] md:text-lg">
            APIFORT RISK SCANNER
          </p>
          <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white md:text-4xl">
            API Güvenliğiniz Ne Kadar Dayanıklı?
          </h2>
          <p className="mt-8 text-base leading-8 text-white/78 md:text-lg md:leading-9">
            10 kısa soruyu yanıtlayın, API güvenlik risk skorunuzu anında görün.
            Müşteriniz sonucu anlık olarak inceleyebilir, e-posta adresini
            bırakabilir ve raporu PDF olarak indirebilir.
          </p>
          <button className="group mt-10 inline-flex items-center gap-3 rounded-full bg-[#3ef08f] px-8 py-4 text-lg font-semibold text-[#062031] shadow-[0_0_30px_rgba(62,240,143,0.24)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_0_40px_rgba(62,240,143,0.38)]">
            Hemen Test Et
            <ArrowUpRight className="h-5 w-5 transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 rounded-[34px] bg-linear-to-r from-cyan-400/15 via-blue-500/15 to-fuchsia-500/15 blur-2xl" />
          <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-white/5 p-4 backdrop-blur-xl shadow-[0_0_40px_rgba(34,211,238,0.08)]">
            <div className="overflow-hidden rounded-[24px]">
              <Image
                src="/apifort-risk-scanner-banner.jpg"
                alt="ApiFort Risk Scanner görseli"
                width={900}
                height={900}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
