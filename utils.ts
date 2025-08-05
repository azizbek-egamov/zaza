import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const formatPhoneNumber = (value: string) => {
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

export const sendToTelegram = async (name: string, phone: string, isContact = false) => {
  const botToken = "8105645545:AAEQzQv7sgGiM8cq9wc_mg6I5h2ubuzBCmQ"
  const chatId = "-1002509262524"

  const cleanPhone = phone.replace(/\s/g, "")
  const fullPhone = `+998${cleanPhone}`

  const messageType = isContact ? "Kontakt forma" : "Qo'ng'iroq so'rovi"
  const message = `#${isContact ? "contact" : "call"}
🆕 Yangi ${messageType}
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

export const scrollToSection = (href: string) => {
  const element = document.querySelector(href)
  if (element) {
    const offsetTop = element.getBoundingClientRect().top + window.pageYOffset - 80
    window.scrollTo({
      top: offsetTop,
      behavior: "smooth",
    })
  }
}
