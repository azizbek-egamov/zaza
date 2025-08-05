"use client"

import { useState, useEffect } from "react"
import { Phone, ArrowUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import Header from "../sections/Header"
import Hero from "../sections/Hero"
import About from "../sections/About"
import Tours from "../sections/Tours"
import Reviews from "../sections/Reviews"
import Contacts from "../sections/Contacts"
import Footer from "../sections/Footer" // Footer komponentini import qilish
import CallModal from "../modals/CallModal"
import GalleryModal from "../modals/GalleryModal"
import type { Language, Destination } from "@/lib/types"

export default function ZazaTravelPage() {
  const [currentLang, setCurrentLang] = useState<Language>("uz-latn")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [galleryOpen, setGalleryOpen] = useState(false)
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null)
  const [showScrollTop, setShowScrollTop] = useState(false)

  // Optimized scroll handler with throttling
  useEffect(() => {
    let ticking = false
    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setShowScrollTop(window.scrollY > 500)
          ticking = false
        })
        ticking = true
      }
    }
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Load saved language
  useEffect(() => {
    if (typeof window !== "undefined") {
      const savedLanguage = localStorage.getItem("zazaLanguage") as Language
      if (savedLanguage && (savedLanguage === "uz-latn" || savedLanguage === "uz-cyrl" || savedLanguage === "ru")) {
        setCurrentLang(savedLanguage)
      }
    }
  }, [])

  const handleLanguageChange = (language: Language) => {
    setCurrentLang(language)
    if (typeof window !== "undefined") {
      localStorage.setItem("zazaLanguage", language)
    }
  }

  const openGallery = (destination: Destination) => {
    setSelectedDestination(destination)
    setGalleryOpen(true)
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <div className="min-h-screen relative">
      {/* Header */}
      <Header
        currentLang={currentLang}
        onLanguageChange={handleLanguageChange}
        onOpenModal={() => setIsModalOpen(true)}
      />
      {/* Hero Section */}
      <Hero currentLang={currentLang} onOpenModal={() => setIsModalOpen(true)} />
      {/* About Section */}
      <About currentLang={currentLang} />
      {/* Tours Section */}
      <Tours currentLang={currentLang} onOpenGallery={openGallery} onOpenModal={() => setIsModalOpen(true)} />
      {/* Reviews Section */}
      <Reviews currentLang={currentLang} />
      {/* Contacts Section */}
      <Contacts currentLang={currentLang} />
      {/* Footer Section */}
      <Footer currentLang={currentLang} /> {/* Footer komponentini qo'shish */}
      {/* Gallery Modal */}
      <GalleryModal
        isOpen={galleryOpen}
        onClose={() => setGalleryOpen(false)}
        destination={selectedDestination}
        currentLang={currentLang}
      />
      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
        {/* Scroll to top button */}
        {showScrollTop && (
          <Button
            onClick={scrollToTop}
            className="w-12 h-12 rounded-full bg-white/90 backdrop-blur-lg border border-white/20 text-gray-700 hover:bg-white shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
          >
            <ArrowUp className="w-5 h-5" />
          </Button>
        )}

        {/* Phone button */}
        <Button
          onClick={() => setIsModalOpen(true)}
          className="w-14 h-14 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 shadow-2xl hover:shadow-green-500/25 transform hover:scale-110 transition-all duration-300"
        >
          <Phone className="w-6 h-6 text-white" />
        </Button>
      </div>
      {/* Call Modal */}
      <CallModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} currentLang={currentLang} />
    </div>
  )
}
