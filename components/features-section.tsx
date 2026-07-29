import Image from "next/image";

const features = [
  "Otomatik API keşfi ve envanter yönetimi",
  "OWASP API Top 10 uyumlu güvenlik taramaları",
  "Hassas veri tespiti ve maskeleme",
  "API trafik analizi ve davranışsal anomali tespiti",
  "WAF / API Gateway / SIEM entegrasyonu",
  "Düşük false positive oranı ve gelişmiş raporlama",
];

export default function FeaturesSection() {
  return (
    <section className="relative overflow-hidden bg-[#040816] px-6 py-24 text-white md:px-10 lg:px-16">
      {/* Arka plan efektleri */}
      <div className="absolute inset-0">
        <div className="absolute left-[8%] top-[10%] h-72 w-72 rounded-full bg-fuchsia-500/10 blur-3xl" />
        <div className="absolute right-[10%] top-[20%] h-80 w-80 rounded-full bg-cyan-400/10 blur-3xl" />
        <div className="absolute bottom-[5%] left-1/2 h-72 w-[55%] -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(rgba(255,255,255,0.8)_1px,transparent_1px)] bg-size-[30px_30px]" />
      </div>

      {/* İçerik */}
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
        {/* Sol - Özellikler listesi */}
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Öne Çıkan Özellikler
          </h2>

          <div className="mt-10 space-y-6">
            {features.map((item) => (
              <div key={item} className="flex items-start gap-4">
                <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-cyan-300/30 bg-cyan-400/10 text-cyan-300 shadow-[0_0_18px_rgba(34,211,238,0.25)]">
                  →
                </div>
                <p className="text-base leading-7 text-white/90 md:text-lg">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Sağ - Görsel */}
        <div className="relative">
          {/* Dış glow */}
          <div className="absolute -inset-3 rounded-[34px] bg-linear-to-r from-fuchsia-500/20 via-cyan-400/15 to-blue-500/20 blur-2xl" />
          
          {/* Kart */}
          <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-4 backdrop-blur-xl shadow-[0_0_40px_rgba(34,211,238,0.08)]">
            <div className="overflow-hidden rounded-[24px]">
              <Image
                src="/Ileri düzeyde API güvenliği kalkanı.png"
                alt="İleri düzeyde API güvenliği kalkanı"
                width={900}
                height={900}
                className="h-auto w-full object-cover"
                priority
              />
            </div>
            
            {/* Alt açıklama */}
            <div className="mt-5 border-t border-white/10 pt-5 text-center">
              <h3 className="text-lg font-semibold text-white md:text-xl">
                AI destekli API güvenlik mimarisi
              </h3>
              <p className="mt-2 text-sm text-white/65 md:text-base">
                Gerçek zamanlı analiz ve koruma
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
