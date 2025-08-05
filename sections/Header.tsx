"use client"

import { useState, useEffect } from "react"
import { Phone, ChevronDown, Menu, X, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet"
import { translations, languageLabels } from "../data"
import type { Language } from "@/lib/types"

interface HeaderProps {
  currentLang: Language
  onLanguageChange: (language: Language) => void
  onOpenModal: () => void
}

export default function Header({ currentLang, onLanguageChange, onOpenModal }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const t = translations[currentLang]

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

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

  const navItems = [
    { key: "home", label: t.nav.home, href: "#home" },
    { key: "about", label: t.nav.about, href: "#about" },
    { key: "tours", label: t.nav.tours, href: "#tours" },
    { key: "reviews", label: t.nav.reviews, href: "#reviews" },
    { key: "contacts", label: t.nav.contacts, href: "#contacts" },
  ]

  return (
    <header
      className={`fixed inset-x-4 top-0 z-[99] transition-all duration-500 rounded-b-3xl rounded-t-none bg-light-greenish-gray/90 backdrop-blur-xl ${
        scrolled ? "shadow-lg border border-white/20" : "shadow-md border border-white/10"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3 flex-shrink-0 group cursor-pointer">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl blur opacity-30 group-hover:opacity-60 transition-opacity duration-300"></div>
              <div className="relative bg-white/10 backdrop-blur-lg rounded-xl p-2 border border-white/20 group-hover:border-white/40 transition-all duration-300">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/erasebg-transformed-56Qw4pnA9HnTxN3d3a9M2DLWXfrPpZ.png"
                  alt="ZAZA Travel Agency Logo"
                  className="w-8 h-6 lg:w-10 lg:h-8 object-contain transform group-hover:scale-110 transition-transform duration-300"
                  onError={(e) => {
                    e.currentTarget.style.display = "none"
                  }}
                />
              </div>
            </div>
            <div>
              <h1 className={`text-xl lg:text-2xl font-bold tracking-wide gradient-text`}>ZAZA</h1>
              <p className={`text-xs lg:text-sm uppercase tracking-wider leading-none text-gray-600`}>
                {t.hero.subtitle}
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden xl:flex items-center space-x-8">
            {navItems.map((item, index) => (
              <button
                key={item.key}
                onClick={() => scrollToSection(item.href)}
                className={`relative font-medium transition-all duration-300 group py-2 px-4 rounded-lg hover:bg-white/10 text-gray-700 hover:text-purple-600`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {item.label}
                <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 transition-all duration-300 group-hover:w-full"></span>
              </button>
            ))}
          </nav>

          {/* Right Side */}
          <div className="flex items-center space-x-3">
            {/* Language Selector */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className={`flex items-center space-x-2 rounded-lg transition-all duration-300 transform hover:scale-105 hover:bg-gray-100 text-gray-700`}
                >
                  <Globe className="w-4 h-4" />
                  <span className="font-medium">{languageLabels[currentLang].label}</span>
                  <ChevronDown className="w-3 h-3 transition-transform duration-300 group-hover:rotate-180" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-48 glass border-white/20">
                <DropdownMenuItem
                  onClick={() => onLanguageChange("uz-latn")}
                  className="cursor-pointer hover:bg-purple-50 transition-colors duration-200"
                >
                  <span className="mr-2">🇺🇿</span>
                  O'zbek (Lotin)
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => onLanguageChange("uz-cyrl")}
                  className="cursor-pointer hover:bg-purple-50 transition-colors duration-200"
                >
                  <span className="mr-2">🇺🇿</span>
                  Ўзбек (Кирил)
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={() => onLanguageChange("ru")}
                  className="cursor-pointer hover:bg-purple-50 transition-colors duration-200"
                >
                  <span className="mr-2">🇷🇺</span>
                  Русский
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Phone Number */}
            <div className="hidden sm:flex">
              <Button
                onClick={onOpenModal}
                variant="ghost"
                className={`flex items-center space-x-2 rounded-full px-4 py-2 font-semibold transition-all duration-300 transform hover:scale-105 magnetic bg-white/10 backdrop-blur-lg border border-white/20 text-gray-700 hover:bg-white/20`}
              >
                <Phone className="w-4 h-4" />
                <span>{t.phone}</span>
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className={`xl:hidden p-2 rounded-lg transition-all duration-300 transform hover:scale-105 hover:bg-gray-100 text-gray-700`}
                >
                  {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80 sm:w-96 p-0 glass border-white/20">
                <div className="flex flex-col h-full">
                  {/* Mobile Menu Header */}
                  <div className="flex items-center justify-between p-6 border-b border-white/10">
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl blur opacity-30"></div>
                        <div className="relative bg-white/10 backdrop-blur-lg rounded-xl p-2 border border-white/20">
                          <img
                            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/erasebg-transformed-56Qw4pnA9HnTxN3d3a9M2DLWXfrPpZ.png"
                            alt="ZAZA Travel Agency Logo"
                            className="w-8 h-6 object-contain"
                            onError={(e) => {
                              e.currentTarget.style.display = "none"
                            }}
                          />
                        </div>
                      </div>
                      <div>
                        <h2 className="text-lg font-bold gradient-text">ZAZA</h2>
                        <p className="text-xs text-gray-400 uppercase tracking-wider">{t.hero.subtitle}</p>
                      </div>
                    </div>
                  </div>

                  {/* Mobile Navigation */}
                  <nav className="flex-1 py-6">
                    <div className="space-y-2 px-6">
                      {navItems.map((item, index) => (
                        <SheetClose asChild key={item.key}>
                          <button
                            onClick={() => scrollToSection(item.href)}
                            className="flex items-center w-full py-4 px-4 text-gray-700 hover:text-purple-600 hover:bg-purple-50 rounded-xl transition-all duration-300 font-medium border-b border-gray-100 last:border-b-0 transform hover:translate-x-2 group"
                            style={{ animationDelay: `${index * 50}ms` }}
                          >
                            <span className="group-hover:gradient-text transition-all duration-300">{item.label}</span>
                          </button>
                        </SheetClose>
                      ))}
                    </div>
                  </nav>

                  {/* Mobile Menu Footer */}
                  <div className="p-6 border-t border-white/10">
                    <Button
                      onClick={onOpenModal}
                      className="w-full bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white px-4 py-3 rounded-xl font-semibold shadow-lg transform hover:scale-105 transition-all duration-300 magnetic"
                    >
                      <Phone className="w-4 h-4 mr-2" />
                      {t.phone}
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
