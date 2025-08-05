"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Star, MapPin, Calendar, Users, Camera, Heart, Share2, Zap, Globe } from "lucide-react"
import { destinations, translations } from "../data"
import type { Language, Destination } from "@/lib/types"

interface ToursProps {
  currentLang: Language
  onOpenGallery: (destination: Destination) => void
  onOpenModal: () => void
}

export default function Tours({ currentLang, onOpenGallery, onOpenModal }: ToursProps) {
  const t = translations[currentLang]
  const [likedCards, setLikedCards] = useState<Set<number>>(new Set())
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set())

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cardId = Number.parseInt(entry.target.getAttribute("data-card-id") || "0")
            setVisibleCards((prev) => new Set([...prev, cardId]))
          }
        })
      },
      { threshold: 0.1, rootMargin: "50px" },
    )

    const cards = document.querySelectorAll("[data-card-id]")
    cards.forEach((card) => observer.observe(card))

    return () => observer.disconnect()
  }, [])

  const toggleLike = (id: number) => {
    const newLiked = new Set(likedCards)
    if (newLiked.has(id)) {
      newLiked.delete(id)
    } else {
      newLiked.add(id)
    }
    setLikedCards(newLiked)
  }

  return (
    <section
      id="tours"
      className="py-24 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-20 w-32 h-32 bg-purple-300 rounded-full blur-3xl animate-float"></div>
        <div
          className="absolute bottom-20 right-20 w-40 h-40 bg-pink-300 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1s" }}
        ></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <div className="text-center mb-16 scroll-reveal">
          <div className="inline-flex items-center gap-2 glass rounded-full px-6 py-2 mb-6 hover-scale transition-transform duration-300">
            <Zap className="w-5 h-5 text-purple-600 animate-pulse-soft" />
            <span className="text-purple-700 font-semibold">Popular Destinations</span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 gradient-text-animated">{t.tours.title}</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">{t.tours.subtitle}</p>
        </div>

        {/* Tours grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {destinations.map((destination, index) => (
            <Card
              key={destination.id}
              data-card-id={destination.id}
              className={`group relative overflow-hidden bg-white/90 backdrop-blur-lg border-0 shadow-soft hover:shadow-large card-hover rounded-2xl transition-all duration-500 ${
                visibleCards.has(destination.id) ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${index * 100}ms` }}
            >
              {/* Image container */}
              <div className="relative overflow-hidden h-64">
                <img
                  src={destination.image || "/placeholder.svg?height=300&width=400"}
                  alt={destination.name[currentLang]}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>

                {/* Floating action buttons */}
                <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0">
                  <Button
                    size="sm"
                    variant="ghost"
                    className="w-10 h-10 rounded-full glass text-white hover:bg-white/20 hover-scale interactive"
                    onClick={() => toggleLike(destination.id)}
                  >
                    <Heart
                      className={`w-4 h-4 transition-all duration-300 ${likedCards.has(destination.id) ? "fill-red-500 text-red-500 scale-110" : ""}`}
                    />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="w-10 h-10 rounded-full glass text-white hover:bg-white/20 hover-scale interactive"
                  >
                    <Share2 className="w-4 h-4" />
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="w-10 h-10 rounded-full glass text-white hover:bg-white/20 hover-scale interactive"
                    onClick={() => onOpenGallery(destination)}
                  >
                    <Camera className="w-4 h-4" />
                  </Button>
                </div>

                {/* Price badge */}
                <div className="absolute top-4 left-4">
                  <Badge className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white border-0 px-4 py-2 text-lg font-bold shadow-medium hover-scale">
                    ${destination.price}
                  </Badge>
                </div>

                {/* Hot deal badge */}
                {destination.price < 400 && (
                  <div className="absolute top-16 left-4">
                    <Badge className="bg-gradient-to-r from-red-500 to-pink-500 text-white border-0 animate-pulse-soft">
                      🔥 Hot Deal
                    </Badge>
                  </div>
                )}

                {/* Rating stars */}
                <div className="absolute bottom-4 left-4 flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 text-yellow-400 fill-current animate-pulse-soft"
                      style={{ animationDelay: `${i * 0.1}s` }}
                    />
                  ))}
                  <span className="text-white text-sm ml-2 font-semibold">4.9</span>
                </div>
              </div>

              <CardContent className="p-6 relative">
                {/* Content */}
                <div className="space-y-4">
                  {/* Header */}
                  <div>
                    <h3 className="text-2xl font-bold text-gray-800 mb-2 group-hover:gradient-text transition-all duration-300">
                      {destination.name[currentLang]}
                    </h3>
                    <div className="flex items-center text-gray-600 mb-3">
                      <MapPin className="w-4 h-4 mr-2 text-purple-500" />
                      <span>{destination.country[currentLang]}</span>
                    </div>
                  </div>

                  {/* Quick info */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <Calendar className="w-4 h-4 text-blue-500" />
                        <span>
                          {destination.nights} {t.tours.nights}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <Users className="w-4 h-4 text-green-500" />
                        <span>2-8 {t.tours.person}</span>
                      </div>
                    </div>
                    <Badge variant="secondary" className="glass text-purple-700 border-0 hover-scale">
                      {destination.description[currentLang]}
                    </Badge>
                  </div>

                  {/* Features */}
                  <div className="space-y-2">
                    <p className="text-sm font-semibold text-gray-800 flex items-center">
                      <Zap className="w-4 h-4 mr-2 text-yellow-500" />
                      {t.tours.includes}
                    </p>
                    <div className="grid grid-cols-1 gap-2">
                      {destination.features[currentLang].slice(0, 3).map((feature, idx) => (
                        <div
                          key={idx}
                          className="flex items-center text-sm text-gray-600 hover:text-gray-800 transition-colors duration-200"
                        >
                          <div className="w-2 h-2 bg-gradient-to-r from-green-400 to-blue-500 rounded-full mr-3 animate-pulse-soft"></div>
                          <span className="group-hover:font-medium transition-all duration-300">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Action button */}
                  <Button
                    onClick={onOpenModal}
                    className="w-full bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 hover:from-purple-700 hover:via-pink-700 hover:to-indigo-700 text-white font-semibold py-3 rounded-xl shadow-medium btn-magnetic transition-all duration-300 border-0 interactive"
                  >
                    <span className="flex items-center justify-center gap-2">
                      <Zap className="w-4 h-4" />
                      Book Now
                    </span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Call to action */}
        <div className="text-center mt-16 scroll-reveal">
          <Button
            onClick={onOpenModal}
            size="lg"
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-12 py-4 rounded-full text-xl font-bold shadow-large btn-magnetic transition-all duration-300 border-0 interactive"
          >
            <Globe className="w-6 h-6 mr-3" />
            Explore All Destinations
          </Button>
        </div>
      </div>
    </section>
  )
}
