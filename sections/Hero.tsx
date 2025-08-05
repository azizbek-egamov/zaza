"use client"
import { Phone, Globe } from "lucide-react"
import { Button } from "@/components/ui/button"
import { translations } from "../data"
import type { Language } from "@/lib/types"

interface HeroProps {
  currentLang: Language
  onOpenModal: () => void
}

export default function Hero({ currentLang, onOpenModal }: HeroProps) {
  const t = translations[currentLang]

  return (
    <section id="home" className="relative min-h-screen overflow-hidden">
      {/* Venice Background with optimized loading */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-violet-900/80 via-purple-800/70 to-blue-900/80 z-10"></div>
        <img
          src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/travel-and-tourism-R1YluUcCAnzDQ4NNzIi28NBwchbOmn.webp"
          alt="Venice Travel Background"
          className="w-full h-full object-cover"
          loading="eager"
        />
      </div>

      {/* Floating Clouds and Airplane Animation Layer */}
      <div className="absolute inset-0 z-20 pointer-events-none overflow-hidden">
        {/* Back Layer Clouds - Behind airplane, well spaced and more transparent */}
        <div className="absolute top-16 left-12 opacity-30">
          <img
            src="/images/cloud1.png"
            alt="Cloud"
            className="w-80 h-52 sm:w-96 sm:h-60 lg:w-112 lg:h-68 xl:w-128 xl:h-76 object-contain animate-cloud-drift-slow filter brightness-150 contrast-75"
            style={{ animationDelay: "0s" }}
          />
        </div>
        <div className="absolute top-8 right-16 opacity-25">
          <img
            src="/images/cloud2.png"
            alt="Cloud"
            className="w-88 h-56 sm:w-104 sm:h-64 lg:w-120 lg:h-72 xl:w-136 xl:h-80 object-contain animate-cloud-drift-slow filter brightness-150 contrast-75"
            style={{ animationDelay: "3s" }}
          />
        </div>
        <div className="absolute top-40 left-1/3 opacity-20">
          <img
            src="/images/cloud3.png"
            alt="Cloud"
            className="w-72 h-46 sm:w-88 sm:h-54 lg:w-104 lg:h-62 xl:w-120 xl:h-70 object-contain animate-cloud-drift-slow filter brightness-150 contrast-75"
            style={{ animationDelay: "6s" }}
          />
        </div>

        {/* Flying Airplane - Middle Layer */}
        <div className="absolute top-28 left-0 w-full z-30">
          <div className="animate-airplane-glide">
            <img
              src="/images/plane.png"
              alt="Flying Airplane"
              className="w-96 h-48 sm:w-112 sm:h-56 md:w-128 md:h-64 lg:w-144 lg:h-72 xl:w-160 xl:h-80 object-contain opacity-90 drop-shadow-2xl filter brightness-110"
            />
          </div>
        </div>

        {/* Front Layer Clouds - In front of airplane, strategically placed and more transparent */}
        <div className="absolute top-20 left-20 opacity-40 z-35">
          <img
            src="/images/cloud-front.png"
            alt="Cloud"
            className="w-84 h-54 sm:w-100 sm:h-62 lg:w-116 lg:h-70 xl:w-132 xl:h-78 object-contain animate-cloud-drift filter brightness-150 contrast-75"
            style={{ animationDelay: "1s" }}
          />
        </div>
        <div className="absolute top-12 right-20 opacity-35 z-35">
          <img
            src="/images/cloud1.png"
            alt="Cloud"
            className="w-76 h-48 sm:w-92 sm:h-56 lg:w-108 lg:h-64 xl:w-124 xl:h-72 object-contain animate-cloud-drift filter brightness-150 contrast-75"
            style={{ animationDelay: "4s" }}
          />
        </div>

        {/* Top Layer Clouds - Above everything, well positioned and more transparent */}
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 opacity-45 z-40">
          <img
            src="/images/cloud3.png"
            alt="Cloud"
            className="w-92 h-58 sm:w-108 sm:h-66 lg:w-124 lg:h-74 xl:w-140 xl:h-82 object-contain animate-cloud-drift-slow filter brightness-150 contrast-75"
            style={{ animationDelay: "0.5s" }}
          />
        </div>
        <div className="absolute top-36 right-8 opacity-30 z-40">
          <img
            src="/images/cloud-back.png"
            alt="Cloud"
            className="w-80 h-52 sm:w-96 sm:h-60 lg:w-112 lg:h-68 xl:w-128 xl:h-76 object-contain animate-cloud-drift filter brightness-150 contrast-75"
            style={{ animationDelay: "2.5s" }}
          />
        </div>

        {/* Additional scattered clouds for depth and transparency */}
        <div className="absolute top-24 left-8 opacity-20 z-25">
          <img
            src="/images/cloud2.png"
            alt="Cloud"
            className="w-64 h-40 sm:w-80 sm:h-48 lg:w-96 lg:h-56 xl:w-112 xl:h-64 object-contain animate-cloud-drift-slow filter brightness-150 contrast-75"
            style={{ animationDelay: "7s" }}
          />
        </div>
        <div className="absolute top-44 right-1/3 opacity-15 z-25">
          <img
            src="/images/cloud1.png"
            alt="Cloud"
            className="w-68 h-44 sm:w-84 sm:h-52 lg:w-100 lg:h-60 xl:w-116 xl:h-68 object-contain animate-cloud-drift filter brightness-150 contrast-75"
            style={{ animationDelay: "5s" }}
          />
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-50">
        <div className="flex flex-col items-center justify-center min-h-screen text-center py-12">
          {/* Logo Section */}
          <div className="mb-8 animate-fade-in-up">
            <div className="relative group">
              <div className="absolute inset-0 bg-gradient-to-r from-violet-600/20 to-blue-600/20 rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500"></div>
              <div className="relative bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-500">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/erasebg-transformed-56Qw4pnA9HnTxN3d3a9M2DLWXfrPpZ.png"
                  alt="ZAZA Travel Agency Logo"
                  className="w-20 h-16 sm:w-24 sm:h-20 lg:w-28 lg:h-24 object-contain mx-auto transition-transform duration-300 hover:scale-110"
                  loading="eager"
                  onError={(e) => {
                    e.currentTarget.style.display = "none"
                  }}
                />
              </div>
            </div>
          </div>

          {/* Brand Name */}
          <div className="mb-6 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            <h1 className="text-7xl sm:text-8xl lg:text-9xl font-bold text-white mb-2 tracking-tight drop-shadow-2xl">
              ZAZA
            </h1>
            <p className="text-2xl sm:text-3xl lg:text-4xl text-white/90 font-light tracking-wide">Travel Agency</p>
          </div>

          {/* Main Slogan */}
          <div className="mb-12 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold text-white leading-tight px-4 drop-shadow-lg">
              Dunyoni istalgan burchagiga biz bilan!
            </h2>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-6 animate-fade-in-up" style={{ animationDelay: "0.6s" }}>
            <Button
              onClick={onOpenModal}
              className="group relative overflow-hidden bg-gradient-to-r from-pink-500 to-pink-600 hover:from-pink-600 hover:to-pink-700 text-white px-8 py-4 rounded-full text-lg font-semibold shadow-2xl hover:shadow-pink-500/25 transition-all duration-300 border-0 min-w-[280px]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <Phone className="w-5 h-5 mr-3 relative z-10" />
              <span className="relative z-10">+998 95 031 29 59</span>
            </Button>

            <Button
              variant="outline"
              className="group border-2 border-white/40 text-white hover:bg-white/10 hover:border-white/60 px-8 py-4 rounded-full text-lg font-semibold backdrop-blur-sm transition-all duration-300 bg-transparent min-w-[200px]"
            >
              <Globe className="w-5 h-5 mr-3 group-hover:rotate-12 transition-transform duration-300" />
              Explore Tours
            </Button>
          </div>

          {/* Floating Elements for Atmosphere */}
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/4 left-10 w-2 h-2 bg-white/30 rounded-full animate-float"></div>
            <div
              className="absolute top-1/3 right-20 w-1.5 h-1.5 bg-white/40 rounded-full animate-float"
              style={{ animationDelay: "1s" }}
            ></div>
            <div
              className="absolute bottom-1/3 left-20 w-1 h-1 bg-white/35 rounded-full animate-float"
              style={{ animationDelay: "2s" }}
            ></div>
            <div
              className="absolute top-2/3 right-1/4 w-1.5 h-1.5 bg-white/25 rounded-full animate-float"
              style={{ animationDelay: "0.5s" }}
            ></div>
          </div>
        </div>
      </div>
    </section>
  )
}
