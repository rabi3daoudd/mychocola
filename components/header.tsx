"use client"

import Link from "next/link"
import { Menu, X } from "lucide-react"
import Image from "next/image"
import { useState } from "react"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 pt-4 px-4 lg:px-8 pointer-events-none">
        <div className="bg-brand-red text-white rounded-2xl shadow-lg pointer-events-auto">
          <div className="px-6 lg:px-12">
            <div className="flex items-center justify-between h-20">
              {/* Left Navigation */}
              <nav className="hidden lg:flex items-center gap-8">
                <Link
                  href="#menu"
                  className="text-sm font-bold uppercase tracking-wide hover:opacity-80 transition-opacity"
                >
                  MENU
                </Link>
                <Link
                  href="#about"
                  className="text-sm font-bold uppercase tracking-wide hover:opacity-80 transition-opacity"
                >
                  ABOUT
                </Link>
                <Link
                  href="#contact"
                  className="text-sm font-bold uppercase tracking-wide hover:opacity-80 transition-opacity"
                >
                  CONTACT
                </Link>
              </nav>

              {/* Center Brand Name */}
              <Link href="/" className="absolute left-1/2 -translate-x-1/2">
                <Image src="/oh-my/logo.png" alt="My Choc O La" width={240} height={120} className="h-24 w-auto" />
              </Link>

              {/* Right Actions */}
              <div className="flex items-center gap-6 ml-auto">
                <div className="flex items-center gap-2 text-sm font-medium">
                  <button className="hover:opacity-80 transition-opacity px-2 py-1">Fr</button>
                  <span className="opacity-50">|</span>
                  <button className="hover:opacity-80 transition-opacity px-2 py-1">En</button>
                </div>
                <button
                  className="hover:opacity-80 transition-opacity"
                  onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                  {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                  <span className="sr-only">{mobileMenuOpen ? "Close menu" : "Open menu"}</span>
                </button>
              </div>
            </div>
          </div>

          <div
            className={`transition-all duration-300 ease-in-out ${
              mobileMenuOpen ? "max-h-[600px] opacity-100" : "max-h-0 opacity-0 overflow-hidden"
            }`}
          >
            <div className="px-6 lg:px-12 pb-12">
              {/* Divider */}
              <div className="border-t border-white/20 mb-12" />

              {/* Navigation Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12">
                {/* Main Page */}
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-tight mb-6">MAIN PAGE</h3>
                  <nav className="flex flex-col gap-4">
                    <Link
                      href="/"
                      className="text-sm uppercase tracking-tight hover:opacity-80 transition-opacity"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      HOME
                    </Link>
                    <Link
                      href="#about"
                      className="text-sm uppercase tracking-tight hover:opacity-80 transition-opacity"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      ABOUT
                    </Link>
                    <Link
                      href="#contact"
                      className="text-sm uppercase tracking-tight hover:opacity-80 transition-opacity"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      CONTACT
                    </Link>
                  </nav>
                </div>

                {/* Menu */}
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-tight mb-6">MENU</h3>
                  <nav className="flex flex-col gap-4">
                    <Link
                      href="#menu"
                      className="text-sm uppercase tracking-tight hover:opacity-80 transition-opacity"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      ALL MENU
                    </Link>
                    <Link
                      href="#menu"
                      className="text-sm uppercase tracking-tight hover:opacity-80 transition-opacity"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      CREPES
                    </Link>
                    <Link
                      href="#menu"
                      className="text-sm uppercase tracking-tight hover:opacity-80 transition-opacity"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      WAFFLES
                    </Link>
                    <Link
                      href="#menu"
                      className="text-sm uppercase tracking-tight hover:opacity-80 transition-opacity"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      MILKSHAKES
                    </Link>
                  </nav>
                </div>

                {/* Info */}
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-tight mb-6">INFO</h3>
                  <nav className="flex flex-col gap-4">
                    <Link
                      href="https://mychocola613.ca/locations/"
                      className="text-sm uppercase tracking-tight hover:opacity-80 transition-opacity"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      LOCATIONS
                    </Link>
                    <Link
                      href="https://mychocola613.ca/menu/"
                      className="text-sm uppercase tracking-tight hover:opacity-80 transition-opacity"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      ORDER ONLINE
                    </Link>
                    <Link
                      href="#contact"
                      className="text-sm uppercase tracking-tight hover:opacity-80 transition-opacity"
                      onClick={() => setMobileMenuOpen(false)}
                    >
                      CONTACT US
                    </Link>
                  </nav>
                </div>

                {/* Social */}
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-tight mb-6">SOCIAL</h3>
                  <nav className="flex flex-col gap-4">
                    <a
                      href="https://facebook.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm uppercase tracking-tight hover:opacity-80 transition-opacity"
                    >
                      FACEBOOK
                    </a>
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm uppercase tracking-tight hover:opacity-80 transition-opacity"
                    >
                      INSTAGRAM
                    </a>
                    <a
                      href="https://twitter.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm uppercase tracking-tight hover:opacity-80 transition-opacity"
                    >
                      TWITTER
                    </a>
                  </nav>
                </div>

                {/* Opening Hours + Illustration */}
                <div className="col-span-2 md:col-span-4 lg:col-span-1 flex flex-col items-end">
                  <div className="text-right mb-8">
                    <h3 className="text-sm font-bold uppercase tracking-tight mb-6">OPENING HOURS</h3>
                    <div className="flex flex-col gap-2 text-sm tracking-tight">
                      <p>Mon-Thu: 4 PM - 12 AM</p>
                      <p>Fri-Sat: 12 PM - 1 AM</p>
                      <p>Sunday: 12 PM - 12 AM</p>
                    </div>
                  </div>
                  <Image
                    src="/footer-illustration.png"
                    alt="Enjoying desserts at My Choc O La"
                    width={200}
                    height={300}
                    className="w-48 h-auto"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  )
}
