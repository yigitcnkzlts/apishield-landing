export default function IntroSection() {
  return (
    <section className="relative overflow-hidden bg-[#050816] px-6 py-24 text-white md:px-10 lg:px-16">
      {/* Galaksi/Nebula arka plan */}
      <div className="absolute inset-0">
        {/* Ana uzay zemini - çoklu nebula katmanları */}
        <div
          className="absolute inset-0"
          style={{
            background: `
              radial-gradient(ellipse at 15% 20%, rgba(168,85,247,0.35), transparent 30%),
              radial-gradient(ellipse at 85% 25%, rgba(34,211,238,0.30), transparent 35%),
              radial-gradient(circle at 50% 50%, rgba(59,130,246,0.20), transparent 40%),
              radial-gradient(ellipse at 30% 75%, rgba(139,92,246,0.25), transparent 35%),
              radial-gradient(ellipse at 70% 80%, rgba(6,182,212,0.20), transparent 30%),
              linear-gradient(to bottom, #020510 0%, #0a1030 50%, #020510 100%)
            `,
          }}
        />

        {/* Büyük nebula glow katmanları */}
        <div className="absolute left-[10%] top-[15%] h-[500px] w-[500px] rounded-full bg-fuchsia-500/30 blur-[120px]" />
        <div className="absolute right-[8%] top-[20%] h-[600px] w-[600px] rounded-full bg-cyan-400/25 blur-[140px]" />
        <div className="absolute left-1/2 top-[50%] h-[400px] w-[70%] -translate-x-1/2 rounded-full bg-blue-500/20 blur-[100px]" />
        <div className="absolute left-[20%] bottom-[10%] h-[350px] w-[350px] rounded-full bg-violet-500/25 blur-[100px]" />

        {/* Yıldız parçacıkları - 3 katman */}
        <div className="absolute inset-0 opacity-50 bg-[radial-gradient(rgba(255,255,255,0.9)_0.5px,transparent_0.5px)] bg-size-[25px_25px]" />
        <div className="absolute inset-0 opacity-35 bg-[radial-gradient(rgba(34,211,238,0.95)_0.8px,transparent_0.8px)] bg-size-[80px_80px]" />
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(rgba(168,85,247,0.9)_1px,transparent_1px)] bg-size-[150px_150px]" />

        {/* Parlayan yıldızlar */}
        <div className="absolute left-[18%] top-[22%] h-1 w-1 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]" />
        <div className="absolute right-[22%] top-[30%] h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.9)]" />
        <div className="absolute left-[65%] top-[45%] h-1 w-1 rounded-full bg-blue-200 shadow-[0_0_8px_rgba(147,197,253,0.8)]" />
        <div className="absolute left-[25%] bottom-[35%] h-1.5 w-1.5 rounded-full bg-fuchsia-300 shadow-[0_0_10px_rgba(232,121,249,0.9)]" />
        <div className="absolute right-[18%] bottom-[28%] h-1 w-1 rounded-full bg-white shadow-[0_0_8px_rgba(255,255,255,0.8)]" />

        {/* Ortadaki enerji çizgisi */}
        <div className="absolute left-1/2 top-[54%] h-px w-[300px] -translate-x-1/2 bg-linear-to-r from-transparent via-cyan-300 to-transparent shadow-[0_0_35px_rgba(34,211,238,1)]" />
        
        {/* Enerji çizgisi merkez ışığı */}
        <div className="absolute left-1/2 top-[54%] h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300/60 blur-xl" />
        
        {/* Enerji dalgaları */}
        <div className="absolute left-1/2 top-[54%] h-px w-[200px] -translate-x-1/2 bg-linear-to-r from-transparent via-blue-400/50 to-transparent blur-sm" />
      </div>

      {/* İçerik */}
      <div className="relative z-10 mx-auto max-w-5xl text-center">
        {/* Ana Başlık */}
        <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
          API Güvenliği, Hız ve Yerli Destekle{" "}
          <span className="block">Birleştiğinde</span>
          <span className="block bg-linear-to-r from-cyan-200 via-blue-200 to-violet-200 bg-clip-text text-transparent drop-shadow-[0_0_25px_rgba(34,211,238,0.4)]">
            Devrim Yaratır!
          </span>
        </h2>

        {/* Alt Başlık */}
        <p className="mt-8 text-lg font-semibold text-white/90 md:text-xl">
          APIFORT: Yerli Güç, Küresel Güvenlik
        </p>

        {/* Açıklama Paragrafı - Premium Card */}
        <div className="mx-auto mt-12 max-w-4xl rounded-[32px] border border-cyan-300/20 bg-linear-to-br from-white/10 via-white/5 to-transparent px-6 py-8 text-base leading-7 text-white/85 backdrop-blur-xl shadow-[0_0_60px_rgba(34,211,238,0.15),inset_0_0_40px_rgba(255,255,255,0.03)] md:px-10 md:text-lg md:leading-8">
          APIFORT, modern web uygulamaları, mikro hizmetler ve API&apos;ler için yapay
          zeka destekli kapsamlı güvenlik çözümleri sunar. %100 yerli teknoloji ile
          geliştirilmiş olan APIFORT, API&apos;lerinizi modern tehditlerden korur ve
          güvenlik açıklarını en hızlı şekilde tespit eder. Güçlü teknolojisi ve
          yerli destek ekibiyle sağladığı hızlı çözüm garantisi sayesinde dijital
          altyapınız her an güvende kalır.
        </div>
      </div>
    </section>
  );
}
