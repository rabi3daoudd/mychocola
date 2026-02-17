import Image from "next/image"

export function HeroSection() {
  return (
    <section className="relative w-full h-screen">
      <Image
        src="/oh-my/mychocola_1756050010_3706338575061401365_50193279086.jpg"
        alt="My Choc O La dessert service"
        fill
        className="object-cover"
        priority
      />

      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />

      <div className="relative h-full max-w-7xl mx-auto px-6 lg:px-8 flex items-center">
        <div className="max-w-2xl text-white">
          <h1 className="font-display text-6xl md:text-7xl font-[700] mb-6 text-balance leading-tight uppercase tracking-tight">
            Crepes, waffles, and shakes done right.
          </h1>

          <p className="text-lg md:text-xl lg:text-2xl mb-8 text-pretty leading-relaxed text-white/90">
            Ottawa&apos;s chocoholic stop for Belgian chocolate desserts, fresh fruit toppings, and signature
            milkshakes.
          </p>

          <div className="flex flex-wrap gap-4">
            <button className="relative overflow-hidden px-8 py-4 text-white font-[700] text-base uppercase rounded-md bg-brand-red border-2 border-brand-red transition-all duration-300 group hover:border-brand-red">
              <span className="absolute inset-0 bg-white rounded-md translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0"></span>
              <span className="relative z-10 transition-colors duration-300 group-hover:text-brand-red flex items-center gap-2">
                VIEW MENU <span>→</span>
              </span>
            </button>
            <button className="relative overflow-hidden px-8 py-4 text-white font-[700] text-base uppercase rounded-md border-2 border-white bg-transparent transition-all duration-300 group hover:border-brand-red">
              <span className="absolute inset-0 bg-white rounded-md translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0"></span>
              <span className="relative z-10 transition-colors duration-300 group-hover:text-brand-red flex items-center gap-2">
                FIND LOCATIONS <span>→</span>
              </span>
            </button>
          </div>

          {/* French version - can be toggled based on language state */}
          <div className="hidden mt-12 pt-8 border-t border-white/20">
            <p className="text-sm text-white/60 mb-2">FR:</p>
            <h2 className="font-display text-5xl md:text-6xl font-[700] mb-3 uppercase tracking-tight">
              Crêpes, gaufres et shakes à la perfection.
            </h2>
            <p className="text-base md:text-lg text-white/90">
              Chocolat belge, fruits frais et desserts signatures.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
