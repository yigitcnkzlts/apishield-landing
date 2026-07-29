const items = [
  {
    title: "Yapay Zeka ile Tehdit Skorlama",
    description:
      "Intelligence Insights modülü ile API trafiğindeki tehditler akıllı skorlarla analiz edilir, en kritik güvenlik açıkları önceliklendirilir.",
  },
  {
    title: "Güvenlikte Ölçeklenebilir Performans",
    description:
      "APIFORT, Kubernetes ve Docker uyumlu mimarisi ile yüksek trafikli ortamlarda dahi kesintisiz API güvenliği sunar.",
  },
  {
    title: "Geliştirici Dostu Entegrasyonlar",
    description:
      "Keycloak, LDAP, MS Teams, Jira, SIEM, WAF ve daha fazlasıyla sorunsuz entegrasyon.",
  },
];

export default function AdvancedInfoSection() {
  return (
    <section className="relative overflow-hidden bg-[#06111b] px-6 py-24 text-white md:px-10 lg:px-16">
      {/* Arka plan */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,#06111b,#07131f,#06111b)]" />
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(rgba(255,255,255,0.7)_1px,transparent_1px)] bg-size-[28px_28px]" />
        <div className="absolute left-[15%] top-[15%] h-72 w-72 rounded-full bg-cyan-400/8 blur-3xl" />
        <div className="absolute right-[10%] bottom-[10%] h-80 w-80 rounded-full bg-fuchsia-500/8 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="space-y-14">
          {items.map((item, index) => (
            <div
              key={item.title}
              className={`grid gap-6 md:grid-cols-[30px_1fr] md:gap-8 ${
                index !== items.length - 1 ? "border-b border-white/6 pb-12" : ""
              }`}
            >
              {/* Sol neon çizgi */}
              <div className="flex justify-start md:justify-center">
                <div className="mt-2 h-20 w-[2px] rounded-full bg-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.7)]" />
              </div>

              {/* İçerik */}
              <div>
                <h3 className="text-2xl font-bold leading-tight tracking-tight text-white md:text-3xl">
                  {item.title}
                </h3>
                <p className="mt-5 max-w-5xl text-base leading-7 text-white/78 md:text-lg">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
