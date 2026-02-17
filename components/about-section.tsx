"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"

export function AboutSection() {
  const leftImageRef = useRef<HTMLDivElement>(null)
  const rightImageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY
      const sectionTop = document.getElementById("about")?.offsetTop || 0
      const offset = scrollY - sectionTop

      if (leftImageRef.current) {
        leftImageRef.current.style.transform = `translateY(${offset * 0.15}px)`
      }
      if (rightImageRef.current) {
        rightImageRef.current.style.transform = `translateY(${offset * -0.15}px)`
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <section id="about" className="relative w-full min-h-screen bg-brand-cream overflow-hidden">
      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-6 py-20 lg:py-32">
        <div className="flex items-center justify-center gap-8 lg:gap-16">
          {/* Left Image - Pre-masked Flower Shape */}
          <div
            ref={leftImageRef}
            className="hidden lg:block relative transition-transform duration-100 ease-out max-w-[200px]"
          >
            <img
              src="/oh-my/mychocola_1756050010_3706338575061401365_50193279086.jpg"
              alt="Chocolate dessert spread"
              className="w-full h-auto"
            />
          </div>

          {/* Center Text */}
          <div className="max-w-4xl text-center relative">
            <h2 className="text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-display font-[700] text-brand-brown leading-tight tracking-tight mb-8">
              WHEN YOU WANT THE REAL{" "}
              <span className="relative inline-block">
                CHOCOLATE
              </span>
              , FRESH FRUIT, AND DESSERTS WORTH THE DRIVE, HEAD TO MY CHOC O LA.
            </h2>

            {/* CTA Button */}
            <button className="mt-12 bg-brand-red hover:bg-white text-white hover:text-brand-red border-2 border-transparent hover:border-brand-red px-8 py-4 rounded-md font-[700] uppercase transition-all duration-300 relative overflow-hidden group">
              <span className="relative z-10 flex items-center gap-2">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </span>
              <span className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            </button>
          </div>

          {/* Right Image - Pre-masked Flower Shape */}
          <div
            ref={rightImageRef}
            className="hidden lg:block relative transition-transform duration-100 ease-out max-w-[200px]"
          >
            <img
              src="/oh-my/mychocola_1746138080_3623191282449937590_50193279086.jpg"
              alt="Dessert plate with waffles and fruit"
              className="w-full h-auto"
            />
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-brand-red overflow-hidden transform -rotate-2 origin-left">
        <div className="flex items-center h-full animate-scroll-left whitespace-nowrap">
          {Array.from({ length: 20 }).map((_, i) => (
            <span key={i} className="text-white text-5xl font-bold uppercase mx-12 flex items-center gap-6">
              <Image src="/flower-shape-2.png" alt="" width={50} height={50} className="inline-block" />
              OPEN LATE, 7 DAYS A WEEK
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
