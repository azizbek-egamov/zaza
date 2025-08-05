"use client"

import { useState } from "react"
import { X, ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import type { Language, Destination } from "../lib/types"

interface GalleryModalProps {
  isOpen: boolean
  onClose: () => void
  destination: Destination | null
  currentLang: Language
}

export default function GalleryModal({ isOpen, onClose, destination, currentLang }: GalleryModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  const nextImage = () => {
    if (destination) {
      setCurrentImageIndex((prev) => (prev === destination.gallery.length - 1 ? 0 : prev + 1))
    }
  }

  const prevImage = () => {
    if (destination) {
      setCurrentImageIndex((prev) => (prev === 0 ? destination.gallery.length - 1 : prev - 1))
    }
  }

  if (!destination) return null

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-6xl w-full max-h-[90vh] p-0 animate-in zoom-in-95 duration-300">
        <div className="relative w-full h-[80vh] bg-black rounded-lg overflow-hidden flex items-center justify-center">
          <Button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-black/70 text-white transform hover:scale-110 transition-all duration-300"
            size="sm"
          >
            <X className="w-4 h-4" />
          </Button>

          <img
            src={destination.gallery[currentImageIndex] || "/placeholder.svg"}
            alt={`${destination.name[currentLang]} - ${currentImageIndex + 1}`}
            className="max-w-full max-h-full object-contain transition-all duration-500"
          />

          <Button
            onClick={prevImage}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white hover:scale-110 transition-all duration-300"
            size="sm"
          >
            <ChevronLeft className="w-4 h-4" />
          </Button>

          <Button
            onClick={nextImage}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white hover:scale-110 transition-all duration-300"
            size="sm"
          >
            <ChevronRight className="w-4 h-4" />
          </Button>

          <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
            {destination.gallery.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImageIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 transform hover:scale-125 ${
                  index === currentImageIndex ? "bg-white scale-125" : "bg-white/50 hover:bg-white/75"
                }`}
              />
            ))}
          </div>

          <div className="absolute bottom-4 left-4 text-white bg-black/30 backdrop-blur-sm rounded-lg px-3 py-2 animate-fade-in">
            <h3 className="text-lg font-bold">{destination.name[currentLang]}</h3>
            <p className="text-sm opacity-90">{destination.country[currentLang]}</p>
            <p className="text-xs opacity-75 mt-1">
              {currentImageIndex + 1} / {destination.gallery.length}
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  )
}
