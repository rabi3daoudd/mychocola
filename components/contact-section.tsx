export function ContactSection() {
  return (
    <section id="contact" className="relative w-full h-screen flex items-center justify-center bg-[#0a0a0a]">
      <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
        <h2 className="text-5xl lg:text-7xl font-bold text-white mb-8">Let&apos;s Make It Sweet</h2>
        <p className="text-xl lg:text-2xl text-white/90 leading-relaxed mb-12">
          Planning a dessert run, group order, or special event? Reach out to My Choc O La.
        </p>
        <a
          href="https://mychocola613.ca/contact-us/"
          className="inline-block bg-brand-red text-white px-12 py-4 rounded-full text-lg font-bold uppercase tracking-wide hover:bg-brand-red/90 transition-colors"
        >
          Contact Us
        </a>
      </div>
    </section>
  )
}
