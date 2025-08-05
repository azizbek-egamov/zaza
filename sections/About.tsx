"use client"

import { useState, useEffect } from "react"
import { Award, Users, Globe, TrendingUp, Heart, Shield, Clock } from "lucide-react"
import { translations } from "../data"
import type { Language } from "@/lib/types"

interface AboutProps {
  currentLang: Language
}

export default function About({ currentLang }: AboutProps) {
  const t = translations[currentLang]
  const [counters, setCounters] = useState({ experience: 0, clients: 0, destinations: 0, tours: 0 })
  const [isVisible, setIsVisible] = useState(false)

  const stats = [
    {
      key: "experience",
      value: 18,
      suffix: "+",
      label: t.about.experience,
      icon: Award,
      color: "from-purple-500 to-violet-500",
    },
    {
      key: "clients",
      value: 5000,
      suffix: "+",
      label: t.about.clients,
      icon: Users,
      color: "from-blue-500 to-cyan-500",
    },
    {
      key: "destinations",
      value: 50,
      suffix: "+",
      label: t.about.destinations,
      icon: Globe,
      color: "from-emerald-500 to-teal-500",
    },
    {
      key: "tours",
      value: 10000,
      suffix: "+",
      label: t.about.tours,
      icon: TrendingUp,
      color: "from-pink-500 to-rose-500",
    },
  ]

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true)
          animateCounters()
        }
      },
      { threshold: 0.3 },
    )

    const element = document.getElementById("about-stats")
    if (element) observer.observe(element)

    return () => observer.disconnect()
  }, [isVisible])

  const animateCounters = () => {
    stats.forEach((stat) => {
      let current = 0
      const increment = stat.value / 50 // Reduced iterations for better performance
      const timer = setInterval(() => {
        current += increment
        if (current >= stat.value) {
          current = stat.value
          clearInterval(timer)
        }
        setCounters((prev) => ({ ...prev, [stat.key]: Math.floor(current) }))
      }, 40) // Increased interval for smoother performance
    })
  }

  return (
    <section
      id="about"
      className="py-24 bg-gradient-to-br from-white via-purple-50/30 to-pink-50/30 relative overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content side */}
          <div>
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full px-6 py-2 mb-6">
              <Heart className="w-5 h-5 text-purple-600" />
              <span className="text-purple-700 font-semibold">About Our Journey</span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              {t.about.title}
            </h2>

            <h3 className="text-2xl text-gray-700 font-semibold mb-6 leading-relaxed">{t.about.subtitle}</h3>

            <p className="text-lg text-gray-600 mb-8 leading-relaxed">{t.about.description}</p>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {[
                { icon: Shield, text: "Trusted & Secure", color: "text-green-600" },
                { icon: Clock, text: "24/7 Support", color: "text-blue-600" },
                { icon: Award, text: "Award Winning", color: "text-purple-600" },
                { icon: Heart, text: "Customer First", color: "text-pink-600" },
              ].map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-4 rounded-xl bg-white/60 backdrop-blur-sm border border-white/20 hover:bg-white/80 transition-all duration-300 transform hover:scale-105"
                >
                  <div
                    className={`w-10 h-10 rounded-full bg-gradient-to-r ${feature.color === "text-green-600" ? "from-green-400 to-emerald-400" : feature.color === "text-blue-600" ? "from-blue-400 to-cyan-400" : feature.color === "text-purple-600" ? "from-purple-400 to-violet-400" : "from-pink-400 to-rose-400"} flex items-center justify-center`}
                  >
                    <feature.icon className="w-5 h-5 text-white" />
                  </div>
                  <span className="font-semibold text-gray-700">{feature.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Visual side */}
          <div className="relative">
            {/* Main image with modern effects */}
            <div className="relative group">
              <div className="relative overflow-hidden rounded-3xl shadow-2xl transform hover:scale-105 transition-all duration-500 bg-white/10 backdrop-blur-lg border border-white/20">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/about-travel.jpg-3LRkvR3XGbsBTNOZQ6C6EZ6IxFCFgu.jpeg"
                  alt="About ZAZA Travel"
                  className="w-full h-96 lg:h-[500px] object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-purple-600/30 via-transparent to-transparent"></div>

                {/* Floating elements */}
                <div className="absolute bottom-6 left-6 bg-white/10 backdrop-blur-lg rounded-2xl p-4 transform translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <p className="text-white font-semibold">Creating Memories Since 2007</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Statistics section */}
        <div id="about-stats" className="mt-20">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={stat.key} className="text-center group transform hover:scale-110 transition-all duration-300">
                <div className="relative mb-4">
                  <div
                    className={`w-20 h-20 mx-auto rounded-2xl bg-gradient-to-r ${stat.color} flex items-center justify-center shadow-lg group-hover:shadow-2xl transition-all duration-300`}
                  >
                    <stat.icon className="w-10 h-10 text-white" />
                  </div>
                </div>

                <div className="text-4xl font-bold mb-2 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  {counters[stat.key as keyof typeof counters]}
                  {stat.suffix}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
