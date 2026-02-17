import { Facebook, Instagram, Twitter, Youtube } from "lucide-react"
import Image from "next/image"

export function Footer() {
  return (
    <footer className="bg-brand-red text-white">
      {/* Top Section */}
      <div className="container mx-auto px-6 lg:px-12 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Brand Section */}
          <div className="lg:col-span-4">
            <p className="text-lg mb-8 leading-relaxed tracking-tight">
              Crepes, waffles, shakes, and rich chocolate desserts made fresh in Ottawa. Sweet, indulgent, and always
              photo-ready.
            </p>
          </div>

          {/* Opening Hours */}
          <div className="lg:col-span-3">
            <h3 className="text-xl font-[700] uppercase tracking-tight mb-6">Opening Hours</h3>
            <div className="space-y-2 text-base tracking-tight">
              <p>Mon-Thu: 4 PM - 12 AM</p>
              <p>Fri-Sat: 12 PM - 1 AM</p>
              <p>Sunday: 12 PM - 12 AM</p>
            </div>
          </div>

          {/* Address */}
          <div className="lg:col-span-3">
            <h3 className="text-xl font-[700] uppercase tracking-tight mb-6">Location</h3>
            <div className="space-y-2 text-base tracking-tight">
              <p>1054B Ogilvie Rd, Gloucester, ON</p>
              <p>2039 Robertson Rd #8, Ottawa, ON</p>
              <p>6537 Bank St, Metcalfe, ON</p>
              <p className="mt-4">613-744-7486</p>
            </div>
            <div className="flex gap-4 mt-6">
              <a href="#" className="hover:opacity-80 transition-opacity" aria-label="Twitter">
                <Twitter className="w-6 h-6" />
              </a>
              <a href="#" className="hover:opacity-80 transition-opacity" aria-label="YouTube">
                <Youtube className="w-6 h-6" />
              </a>
              <a href="#" className="hover:opacity-80 transition-opacity" aria-label="Instagram">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="hover:opacity-80 transition-opacity" aria-label="Facebook">
                <Facebook className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Illustration */}
          <div className="lg:col-span-2 flex justify-end">
            <div className="w-64 h-auto relative">
              <Image
                src="/footer-illustration.png"
                alt="Person enjoying desserts"
                width={300}
                height={400}
                className="w-full h-auto"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="container mx-auto px-6 lg:px-12">
        <div className="border-t border-white/20" />
      </div>

      {/* Bottom Links Section */}
      <div className="container mx-auto px-6 lg:px-12 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Main Page */}
          <div>
            <h4 className="text-sm font-[700] uppercase tracking-tight mb-4">Main Page</h4>
            <ul className="space-y-2 text-sm tracking-tight">
              <li>
                <a href="#" className="hover:underline">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:underline">
                  About
                </a>
              </li>
              <li>
                <a href="#menu" className="hover:underline">
                  Menu
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:underline">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h4 className="text-sm font-[700] uppercase tracking-tight mb-4">Information</h4>
            <ul className="space-y-2 text-sm tracking-tight">
              <li>
                <a href="#" className="hover:underline">
                  Locations
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Gift Cards
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Private Events
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-sm font-[700] uppercase tracking-tight mb-4">Legal</h4>
            <ul className="space-y-2 text-sm tracking-tight">
              <li>
                <a href="#" className="hover:underline">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Accessibility
                </a>
              </li>
            </ul>
          </div>

          {/* Order */}
          <div>
            <h4 className="text-sm font-[700] uppercase tracking-tight mb-4">Order</h4>
            <ul className="space-y-2 text-sm tracking-tight">
              <li>
                <a href="#" className="hover:underline">
                  Full Menu
                </a>
              </li>
              <li>
                <a href="#" className="hover:underline">
                  Locations
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:underline">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-white/20 text-center text-sm tracking-tight">
          <p>&copy; {new Date().getFullYear()} My Choc O La. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
