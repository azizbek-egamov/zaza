"use client"

import { Facebook, Instagram, TextIcon as Telegram, Youtube, MapPin, Phone, Mail } from "lucide-react"
import { translations } from "../data"
import type { Language } from "@/lib/types"

interface FooterProps {
  currentLang: Language
}

export default function Footer({ currentLang }: FooterProps) {
  const t = translations[currentLang]

  const navItems = [
    { key: "home", label: t.nav.home, href: "#home" },
    { key: "about", label: t.nav.about, href: "#about" },
    { key: "tours", label: t.nav.tours, href: "#tours" },
    { key: "reviews", label: t.nav.reviews, href: "#reviews" },
    { key: "contacts", label: t.nav.contacts, href: "#contacts" },
  ]

  const socialLinks = [
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Telegram, href: "#", label: "Telegram" },
    { icon: Youtube, href: "#", label: "YouTube" },
  ]

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      const offsetTop = element.getBoundingClientRect().top + window.pageYOffset - 80
      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      })
    }
  }

  return (
    <footer className="bg-gradient-to-br from-gray-800 via-gray-900 to-black text-gray-300 py-16 lg:py-20 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/4 left-1/4 w-40 h-40 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute bottom-1/3 right-1/4 w-52 h-52 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-32 h-32 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-3 group cursor-pointer">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl blur opacity-30 group-hover:opacity-60 transition-opacity duration-300"></div>
                <div className="relative bg-white/10 backdrop-blur-lg rounded-xl p-2 border border-white/20 group-hover:border-white/40 transition-all duration-300">
                  <img
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/erasebg-transformed-56Qw4pnA9HnTxN3d3a9M2DLWXfrPpZ.png"
                    alt="ZAZA Travel Agency Logo"
                    className="w-10 h-8 object-contain transform group-hover:scale-110 transition-transform duration-300"
                    onError={(e) => {
                      e.currentTarget.style.display = "none"
                    }}
                  />
                </div>
              </div>
              <div>
                <h2 className="text-2xl font-bold tracking-wide text-white">ZAZA</h2>
                <p className="text-sm uppercase tracking-wider leading-none text-gray-400">Travel Agency</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed">
              {t.about.description.split(".")[0]}. {t.about.description.split(".")[1]}.
            </p>
            <p className="text-xs text-gray-500">
              &copy; {new Date().getFullYear()} ZAZA Travel Agency. {t.footer.copyright}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">{t.footer.quickLinks}</h3>
            <ul className="space-y-3">
              {navItems.map((item) => (
                <li key={item.key}>
                  <button
                    onClick={() => scrollToSection(item.href)}
                    className="text-gray-400 hover:text-white transition-colors duration-300 text-sm relative group"
                  >
                    {item.label}
                    <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-pink-400 transition-all duration-300 group-hover:w-full"></span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Us */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">{t.footer.contactUs}</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-purple-400 flex-shrink-0 mt-1" />
                <span className="text-sm">{t.footer.address}</span>
              </li>
              <li className="flex items-start space-x-3">
                <Phone className="w-5 h-5 text-pink-400 flex-shrink-0 mt-1" />
                <a href={`tel:${t.phone}`} className="text-sm hover:text-white transition-colors duration-300">
                  {t.phone}
                </a>
              </li>
              <li className="flex items-start space-x-3">
                <Mail className="w-5 h-5 text-blue-400 flex-shrink-0 mt-1" />
                <a href="mailto:info@zazatravel.uz" className="text-sm hover:text-white transition-colors duration-300">
                  {t.footer.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Follow Us */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-6">{t.footer.followUs}</h3>
            <div className="flex space-x-4">
              {socialLinks.map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  className="w-10 h-10 bg-gray-700 rounded-full flex items-center justify-center text-gray-300 hover:bg-gradient-to-r hover:from-purple-500 hover:to-pink-500 hover:text-white transition-all duration-300 transform hover:scale-110 shadow-lg hover:shadow-xl"
                >
                  <link.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom copyright and developer info */}
        <div className="border-t border-gray-700 mt-12 pt-8 text-center text-sm text-gray-500">
          <p>
            Developed by{" "}
            <a
              href="https://ardentsoft.uz"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 font-medium transition-colors duration-300"
            >
              Ardentsoft
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
