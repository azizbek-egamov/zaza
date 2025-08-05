"use client"

import type React from "react"

import { useState } from "react"
import { Phone, User } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { translations } from "../data"
import type { Language } from "@/lib/types"

interface CallModalProps {
  isOpen: boolean
  onClose: () => void
  currentLang: Language
}

export default function CallModal({ isOpen, onClose, currentLang }: CallModalProps) {
  const t = translations[currentLang]
  const [formData, setFormData] = useState({ name: "", phone: "" })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)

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

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value)
    setFormData({ ...formData, phone: formatted })
  }

  const sendToTelegram = async (name: string, phone: string) => {
    const botToken = "8105645545:AAEQzQv7sgGiM8cq9wc_mg6I5h2ubuzBCmQ"
    const chatId = "-1002509262524"

    const cleanPhone = phone.replace(/\s/g, "")
    const fullPhone = `+998${cleanPhone}`

    const message = `#call
🆕 Yangi Qo'ng'iroq so'rovi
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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!formData.name.trim()) {
      alert(t.modal.nameRequired)
      return
    }

    if (!formData.phone.trim() || formData.phone.replace(/\s/g, "").length !== 9) {
      alert(t.modal.phoneRequired)
      return
    }

    setIsSubmitting(true)

    try {
      const success = await sendToTelegram(formData.name, formData.phone)

      if (success) {
        setShowSuccess(true)
        setFormData({ name: "", phone: "" })
        setTimeout(() => {
          setShowSuccess(false)
          onClose()
        }, 3000)
      } else {
        alert(t.modal.error)
      }
    } catch (error) {
      console.error("Error:", error)
      alert(t.modal.error)
    }

    setIsSubmitting(false)
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md animate-scale-in glass border-white/20 shadow-large">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-gray-800">
            <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center animate-pulse-soft">
              <Phone className="w-4 h-4 text-white" />
            </div>
            {t.modal.title}
          </DialogTitle>
        </DialogHeader>

        {showSuccess ? (
          <div className="flex flex-col items-center justify-center py-8 space-y-4 animate-bounce-in">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center animate-bounce-in">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-green-600">So'rov yuborildi!</h3>
            <p className="text-gray-600 text-center">Tez orada siz bilan bog'lanamiz</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2 animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              <Label htmlFor="name" className="flex items-center gap-2 text-gray-700 font-medium">
                <div className="w-5 h-5 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center animate-pulse-soft">
                  <User className="w-3 h-3 text-white" />
                </div>
                {t.modal.name}
              </Label>
              <div className="relative group">
                <Input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder={t.modal.name}
                  required
                  className="w-full h-12 px-4 bg-white/90 border border-gray-200 rounded-xl focus:border-purple-400 focus:outline-none transition-all duration-300 placeholder:text-gray-400 text-gray-800 shadow-soft hover:shadow-medium focus:shadow-medium hover-lift focus-ring"
                />
              </div>
            </div>
            <div className="space-y-2 animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <Label htmlFor="phone" className="flex items-center gap-2 text-gray-700 font-medium">
                <div className="w-5 h-5 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center animate-pulse-soft">
                  <Phone className="w-3 h-3 text-white" />
                </div>
                {t.modal.phoneLabel}
              </Label>
              <div className="relative">
                <div className="flex">
                  <div className="flex items-center px-3 bg-gray-100 border border-r-0 border-gray-300 rounded-l-xl text-gray-700 font-medium">
                    +998
                  </div>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handlePhoneChange}
                    placeholder="99 111 11 11"
                    required
                    className="flex-1 h-12 px-4 bg-white/90 border border-gray-200 rounded-r-xl focus:border-green-400 focus:outline-none transition-all duration-300 placeholder:text-gray-400 text-gray-800 shadow-soft hover:shadow-medium focus:shadow-medium hover-lift focus-ring"
                    maxLength={12}
                  />
                </div>
              </div>
            </div>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-12 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-semibold rounded-xl shadow-medium hover:shadow-large btn-magnetic transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden animate-fade-in-up interactive"
              style={{ animationDelay: "0.3s" }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              {isSubmitting ? (
                <div className="flex items-center gap-2 relative z-10">
                  <div className="spinner"></div>
                  <span>Yuborilmoqda...</span>
                </div>
              ) : (
                <div className="flex items-center gap-2 relative z-10">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                    />
                  </svg>
                  {t.modal.submit}
                </div>
              )}
            </Button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}
