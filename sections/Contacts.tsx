"use client"

import type React from "react"

import { useState } from "react"
import { Phone, MapPin, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { translations } from "../data"
import type { Language } from "@/lib/types"

interface ContactsProps {
  currentLang: Language
}

export default function Contacts({ currentLang }: ContactsProps) {
  const t = translations[currentLang]
  const [contactFormData, setContactFormData] = useState({ name: "", phone: "" })
  const [isContactSubmitting, setIsContactSubmitting] = useState(false)
  const [showContactSuccess, setShowContactSuccess] = useState(false)

  const formatPhoneNumber = (value: string) => {
    const digits = value.replace(/\D/g, "")
    const limitedDigits = digits.slice(0, 9)
    let formatted = ""
    for (let i = 0; i < limitedDigits.length; i++) {
      if (i === 2 || i === 5 || i === 7) {
        formatted += " "
      }
      formatted += limitedDigits[i]
    }
    return formatted
  }

  const handleContactPhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value)
    setContactFormData({ ...contactFormData, phone: formatted })
  }

  const sendToTelegram = async (name: string, phone: string) => {
    const botToken = "8105645545:AAEQzQv7sgGiM8cq9wc_mg6I5h2ubuzBCmQ"
    const chatId = "-1002509262524"

    const cleanPhone = phone.replace(/\s/g, "")
    const fullPhone = `+998${cleanPhone}`

    const message = `#contact
🆕 Yangi Kontakt forma
👤 Ism: ${name}
📞 Telefon: ${fullPhone}
🕐 Vaqt: ${new Date().toLocaleString("uz-UZ")}

ZAZA Travel Agency`

    try {
      const response = await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: chatId,
          text: message,
          parse_mode: "HTML",
        }),
      })

      if (!response.ok) {
        throw new Error("Failed to send message")
      }

      return true
    } catch (error) {
      console.error("Error sending to Telegram:", error)
      return false
    }
  }

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!contactFormData.name.trim()) {
      alert(t.modal.nameRequired)
      return
    }

    if (!contactFormData.phone.trim() || contactFormData.phone.replace(/\s/g, "").length !== 9) {
      alert(t.modal.phoneRequired)
      return
    }

    setIsContactSubmitting(true)

    try {
      const success = await sendToTelegram(contactFormData.name, contactFormData.phone)

      if (success) {
        setShowContactSuccess(true)
        setContactFormData({ name: "", phone: "" })
        setTimeout(() => {
          setShowContactSuccess(false)
        }, 3000)
      } else {
        alert(t.modal.error)
      }
    } catch (error) {
      console.error("Error:", error)
      alert(t.modal.error)
    }

    setIsContactSubmitting(false)
  }

  return (
    <section id="contacts" className="py-16 lg:py-24 bg-white animate-on-scroll">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16 animate-fade-in-up">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-800 mb-4 animate-gradient-text">
            {t.contacts.title}
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">{t.contacts.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Form with enhanced animations */}
          <div className="animate-slide-in-left">
            <Card className="shadow-2xl border-0 bg-gradient-to-br from-white to-gray-50 backdrop-blur-sm transform hover:scale-105 transition-all duration-500 hover:rotate-1">
              <CardContent className="p-8 lg:p-10">
                <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg transform hover:scale-110 hover:rotate-12 transition-all duration-300 animate-float">
                    <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 8l7.89 3.26a2 2 0 001.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-2xl lg:text-3xl font-bold text-gray-800 mb-2 animate-gradient-text">
                    {t.contacts.form.title}
                  </h3>
                  <p className="text-gray-600">Biz bilan bog'laning va eng yaxshi takliflarni oling</p>
                </div>
                {showContactSuccess ? (
                  <div className="flex flex-col items-center justify-center py-8 space-y-4 animate-bounce-in">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center animate-bounce">
                      <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h4 className="text-lg font-semibold text-green-600">Xabar yuborildi!</h4>
                    <p className="text-gray-600 text-center">Tez orada siz bilan bog'lanamiz</p>
                  </div>
                ) : (
                  <form onSubmit={handleContactSubmit} className="space-y-6">
                    <div className="space-y-3 animate-slide-in-up" style={{ animationDelay: "0.2s" }}>
                      <Label htmlFor="contact-name" className="flex items-center gap-2 text-gray-700 font-medium">
                        <div className="w-5 h-5 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center animate-pulse">
                          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                            />
                          </svg>
                        </div>
                        {t.contacts.form.name}
                      </Label>
                      <div className="relative group">
                        <Input
                          id="contact-name"
                          type="text"
                          value={contactFormData.name}
                          onChange={(e) => setContactFormData({ ...contactFormData, name: e.target.value })}
                          placeholder={t.contacts.form.name}
                          required
                          className="w-full h-14 px-4 bg-white border border-gray-200 rounded-xl focus:border-blue-400 focus:outline-none transition-all duration-300 placeholder:text-gray-400 text-gray-800 text-lg shadow-sm hover:shadow-md focus:shadow-lg transform focus:scale-105"
                        />
                      </div>
                    </div>
                    <div className="space-y-3 animate-slide-in-up" style={{ animationDelay: "0.4s" }}>
                      <Label htmlFor="contact-phone" className="flex items-center gap-2 text-gray-700 font-medium">
                        <div className="w-5 h-5 bg-gradient-to-r from-amber-500 to-orange-500 rounded-full flex items-center justify-center animate-pulse">
                          <Phone className="w-3 h-3 text-white" />
                        </div>
                        {t.contacts.form.phone}
                      </Label>
                      <div className="relative">
                        <div className="flex">
                          <div className="flex items-center px-3 bg-gray-100 border border-r-0 border-gray-300 rounded-l-xl text-gray-700 font-medium">
                            +998
                          </div>
                          <Input
                            id="contact-phone"
                            type="tel"
                            value={contactFormData.phone}
                            onChange={handleContactPhoneChange}
                            placeholder="99 111 11 11"
                            required
                            className="flex-1 h-14 px-4 bg-white border border-gray-200 rounded-r-xl focus:border-amber-400 focus:outline-none transition-all duration-300 placeholder:text-gray-400 text-gray-800 text-lg shadow-sm hover:shadow-md focus:shadow-lg transform focus:scale-105"
                            maxLength={12}
                          />
                        </div>
                      </div>
                    </div>
                    <Button
                      type="submit"
                      disabled={isContactSubmitting}
                      className="w-full h-14 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white font-bold text-lg rounded-2xl shadow-xl hover:shadow-2xl transform hover:scale-105 hover:-translate-y-1 transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden animate-slide-in-up"
                      style={{ animationDelay: "0.6s" }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent transform -skew-x-12 -translate-x-full hover:translate-x-full transition-transform duration-700"></div>
                      {isContactSubmitting ? (
                        <div className="flex items-center gap-3 relative z-10">
                          <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                          <span>Yuborilmoqda...</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-3 relative z-10">
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M3 8l7.89 3.26a2 2 0 001.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                            />
                          </svg>
                          {t.contacts.form.submit}
                        </div>
                      )}
                    </Button>
                  </form>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Contact Info with enhanced animations */}
          <div className="space-y-8 animate-slide-in-right">
            {[
              {
                icon: Phone,
                title: t.contacts.info.phone,
                content: t.phone,
                bgColor: "bg-green-100",
                iconColor: "text-green-600",
                delay: "0.2s",
              },
              {
                icon: MapPin,
                title: t.contacts.info.address,
                content: t.contacts.address,
                bgColor: "bg-amber-100",
                iconColor: "text-amber-600",
                delay: "0.4s",
              },
              {
                icon: Clock,
                title: t.contacts.info.workTime,
                content: t.contacts.info.workHours,
                bgColor: "bg-blue-100",
                iconColor: "text-blue-600",
                delay: "0.6s",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="flex items-start space-x-4 animate-slide-in-up transform hover:scale-105 transition-all duration-300"
                style={{ animationDelay: item.delay }}
              >
                <div
                  className={`w-12 h-12 ${item.bgColor} rounded-full flex items-center justify-center flex-shrink-0 transform hover:scale-110 hover:rotate-12 transition-all duration-300 animate-float`}
                >
                  <item.icon className={`w-6 h-6 ${item.iconColor}`} />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-2">{item.title}</h4>
                  <p className="text-gray-600">{item.content}</p>
                </div>
              </div>
            ))}

            {/* Google Maps with enhanced styling */}
            <div className="mt-8 animate-slide-in-up" style={{ animationDelay: "0.8s" }}>
              <div className="w-full h-64 rounded-lg overflow-hidden shadow-lg transform hover:scale-105 transition-all duration-500 hover:shadow-2xl">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2998.5498707!2d60.6351063!3d41.5501718!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x41dfc91f3161d24d%3A0x8e2c995863977411!2sXORAZM%20FOREX%20-%20TREYDING%20AKADEMIYASI!5e0!3m2!1sen!2s!4v1703123456789!5m2!1sen!2s"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="ZAZA Travel Agency Location"
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
