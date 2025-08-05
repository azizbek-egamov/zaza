"use client"

import { Star } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { reviews, translations } from "../data"
import type { Language } from "@/lib/types"

interface ReviewsProps {
  currentLang: Language
}

export default function Reviews({ currentLang }: ReviewsProps) {
  const t = translations[currentLang]

  return (
    <section
      id="reviews"
      className="py-16 lg:py-24 bg-gradient-to-br from-purple-50 via-pink-50 to-amber-50 relative overflow-hidden animate-on-scroll"
    >
      {/* Enhanced background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-32 h-32 bg-purple-300 rounded-full blur-xl animate-float"></div>
        <div
          className="absolute bottom-20 right-20 w-40 h-40 bg-pink-300 rounded-full blur-xl animate-float"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-amber-300 rounded-full blur-xl animate-float"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-12 lg:mb-16 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-6 py-2 rounded-full shadow-lg mb-6 transform hover:scale-105 transition-all duration-300">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 text-yellow-400 fill-current animate-pulse"
                  style={{ animationDelay: `${i * 0.1}s` }}
                />
              ))}
            </div>
            <span className="text-sm font-semibold text-gray-700">4.9/5 • 1000+ reviews</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 mb-4 animate-gradient-text">
            {t.reviews.title}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">{t.reviews.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {reviews.map((review, index) => (
            <Card
              key={review.id}
              className="hover:shadow-2xl transition-all duration-700 transform hover:-translate-y-4 bg-white/90 backdrop-blur-sm border-0 shadow-lg hover:rotate-2 group animate-card-appear hover:shadow-purple-200/50"
              style={{ animationDelay: `${index * 200}ms` }}
            >
              <CardContent className="p-6 relative">
                {/* Enhanced decorative elements */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-purple-100 to-pink-100 rounded-bl-3xl opacity-50 group-hover:opacity-70 transition-opacity duration-300"></div>
                <div className="absolute bottom-0 left-0 w-16 h-16 bg-gradient-to-tr from-amber-100 to-orange-100 rounded-tr-3xl opacity-50 group-hover:opacity-70 transition-opacity duration-300"></div>

                <div className="relative z-10">
                  <div className="flex items-center mb-4">
                    <div className="relative">
                      <div className="w-14 h-14 bg-gradient-to-r from-purple-400 via-pink-500 to-amber-500 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4 shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                        {review.name.charAt(0)}
                      </div>
                      <div className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center animate-bounce">
                        <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                            clipRule="evenodd"
                          />
                        </svg>
                      </div>
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-800 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-pink-600 transition-all duration-300">
                        {review.name}
                      </h4>
                      <div className="flex items-center mb-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 transition-all duration-500 ${
                              i < review.rating
                                ? "text-yellow-400 fill-current transform group-hover:scale-125 animate-pulse"
                                : "text-gray-300"
                            }`}
                            style={{ transitionDelay: `${i * 100}ms` }}
                          />
                        ))}
                      </div>
                      <p className="text-xs text-gray-500">{review.date}</p>
                    </div>
                  </div>

                  <div className="relative">
                    <svg
                      className="absolute -top-2 -left-2 w-8 h-8 text-purple-200 opacity-50 animate-pulse"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 6.707a1 1 0 010-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 5.414V13a1 1 0 11-2 0V5.414L7.707 6.707a1 1 0 01-1.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    <p className="text-gray-600 leading-relaxed italic group-hover:text-gray-800 transition-colors duration-300 pl-4">
                      "{review.text}"
                    </p>
                  </div>

                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full animate-pulse">
                        Tasdiqlangan mijoz
                      </span>
                      <div className="flex items-center text-xs text-gray-500">
                        <svg className="w-3 h-3 mr-1 animate-pulse" fill="currentColor" viewBox="0 0 20 20">
                          <path
                            fillRule="evenodd"
                            d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z"
                            clipRule="evenodd"
                          />
                        </svg>
                        {review.date}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12 animate-fade-in-up" style={{ animationDelay: "1s" }}>
          <div className="inline-flex items-center gap-4 bg-white/90 backdrop-blur-sm px-8 py-4 rounded-2xl shadow-lg transform hover:scale-105 transition-all duration-300">
            <div className="text-center">
              <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 animate-pulse">
                4.9
              </div>
              <div className="text-xs text-gray-600">O'rtacha reyting</div>
            </div>
            <div className="w-px h-12 bg-gray-200"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-orange-600 animate-pulse">
                1000+
              </div>
              <div className="text-xs text-gray-600">Mijozlar sharhi</div>
            </div>
            <div className="w-px h-12 bg-gray-200"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-600 animate-pulse">
                98%
              </div>
              <div className="text-xs text-gray-600">Tavsiya etishadi</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
