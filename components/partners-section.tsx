const partners = ["Türk Telekom", "DeFacto"];

export default function PartnersSection() {
  return (
    <section className="relative overflow-hidden bg-[#06111b] px-6 py-24 text-white md:px-10 lg:px-16">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.08),transparent_30%),linear-gradient(to_bottom,#06111b,#07131f,#06111b)]" />
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(rgba(255,255,255,0.7)_1px,transparent_1px)] bg-size-[28px_28px]" />
        <div className="absolute left-[18%] top-[20%] h-72 w-72 rounded-full bg-cyan-400/8 blur-3xl" />
        <div className="absolute right-[15%] bottom-[12%] h-80 w-80 rounded-full bg-fuchsia-500/8 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="text-center">
          <p className="text-base font-semibold uppercase tracking-[0.3em] text-[#3ef08f] md:text-lg">
            BİRLİKTE ÇALIŞTIĞIMIZ FİRMALAR
          </p>
        </div>

        <div className="mt-16 grid items-center justify-items-center gap-16 md:grid-cols-2">
          {partners.map((partner) => (
            <div
              key={partner}
              className="flex min-h-[160px] w-full items-center justify-center rounded-[28px] border border-white/8 bg-white/3 px-8 py-10 text-center backdrop-blur-md shadow-[0_0_30px_rgba(34,211,238,0.04)] transition duration-300 hover:border-cyan-300/20 hover:bg-white/5"
            >
              <span className="text-3xl font-light tracking-tight text-white/90 md:text-5xl">
                {partner}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
