import {
  Flag,
  Shield,
  RefreshCw,
  Zap,
  Clock3,
  type LucideIcon,
} from "lucide-react";

type FeatureItem = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const features: FeatureItem[] = [
  {
    icon: Flag,
    title: "%100 Yerli Teknoloji",
    description:
      "Hızlı ve kesintisiz destek, global rakiplere karşı büyük avantaj sağlar.",
  },
  {
    icon: Clock3,
    title: "Yerli Destek, Hızlı Çözüm",
    description:
      "Ürüne hâkim uzman ekip tarafından anında destek ve hızlı çözüm sunulur.",
  },
  {
    icon: Shield,
    title: "Entegre Güvenlik",
    description:
      "Tek bir platformda tam entegre API güvenliği sağlayın.",
  },
  {
    icon: Zap,
    title: "Performans Zafiyetini Unutun",
    description:
      "API trafiğini kesintiye uğratmadan güvenliği artırın.",
  },
  {
    icon: RefreshCw,
    title: "Sürekli Güncellenen Güvenlik İstihbaratı",
    description:
      "Güncel tehditlere karşı otomatik koruma ve sürekli analiz sağlayın.",
  },
  {
    icon: Zap,
    title: "Hızlı Çözüm Garantisi",
    description:
      "Uzman ekiple 7/24 yanınızda olan güçlü bir destek yapısı elde edin.",
  },
];

function FeatureCard({
  icon: Icon,
  title,
  description,
}: FeatureItem) {
  return (
    <div className="h-full">
      <div className="flex h-full min-h-[320px] flex-col rounded-[32px] border border-cyan-300/20 bg-[linear-gradient(180deg,rgba(18,26,61,0.95)_0%,rgba(8,14,34,0.96)_100%)] p-8 shadow-[0_0_30px_rgba(34,211,238,0.08)]">
        {/* İkon */}
        <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
          <Icon className="h-8 w-8 text-cyan-300" />
        </div>

        {/* Başlık - sabit yükseklik */}
        <h3 className="min-h-[88px] text-2xl font-bold leading-tight text-white">
          {title}
        </h3>

        {/* Açıklama - sabit yükseklik */}
        <p className="mt-6 min-h-[96px] text-base leading-7 text-white/75">
          {description}
        </p>

        {/* Alt gradient çizgi */}
        <div className="mt-auto pt-8">
          <div className="h-4 w-full rounded-full bg-linear-to-r from-cyan-300 via-cyan-200 to-fuchsia-300 opacity-90 blur-[1px]" />
        </div>
      </div>
    </div>
  );
}

export default function WhyApifortSection() {
  return (
    <section className="relative overflow-hidden bg-[#040816] px-6 py-24 text-white md:px-10 lg:px-16">
      {/* Arka plan efektleri */}
      <div className="absolute inset-0">
        {/* Ana gradient */}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#040816_0%,#05102a_35%,#040816_100%)]" />
        
        {/* Glow katmanları */}
        <div className="absolute left-[8%] top-[8%] h-64 w-64 rounded-full bg-fuchsia-500/20 blur-3xl" />
        <div className="absolute right-[10%] top-[10%] h-72 w-72 rounded-full bg-cyan-400/20 blur-3xl" />
        <div className="absolute left-[18%] bottom-[12%] h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />
        <div className="absolute right-[12%] bottom-[8%] h-72 w-72 rounded-full bg-violet-500/10 blur-3xl" />

        {/* Yıldızlar */}
        <div className="absolute inset-0 opacity-45 bg-[radial-gradient(rgba(255,255,255,0.85)_1px,transparent_1px)] bg-size-[28px_28px]" />
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(rgba(34,211,238,0.8)_1px,transparent_1px)] bg-size-[120px_120px]" />

        {/* Dekoratif halkalar */}
        <div className="absolute right-[9%] top-[18%] h-[320px] w-[320px] rounded-full border border-cyan-300/10" />
        <div className="absolute right-[11%] top-[20%] h-[260px] w-[260px] rounded-full border border-cyan-300/10" />
        <div className="absolute right-[13%] top-[22%] h-[200px] w-[200px] rounded-full border border-cyan-300/10" />
      </div>

      {/* İçerik */}
      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Başlık */}
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-4xl font-bold tracking-tight text-white md:text-5xl">
            Neden{" "}
            <span className="bg-linear-to-r from-white to-cyan-300 bg-clip-text text-transparent">
              APIFORT?
            </span>
          </h2>
          <p className="mt-4 text-xl text-white/72">
            API güvenliğinde fark yaratan teknolojiler
          </p>
          <div className="mx-auto mt-6 h-px w-80 max-w-full bg-linear-to-r from-transparent via-cyan-300 to-transparent shadow-[0_0_28px_rgba(34,211,238,0.85)]" />
        </div>

        {/* Feature Grid */}
        <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-3">
          {features.map((feature) => (
            <FeatureCard
              key={feature.title}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
