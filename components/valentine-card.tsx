"use client"

import { useState, useEffect, useCallback } from "react"
import { Button } from "@/components/ui/button"
import Image from "next/image"

const catImages = [
  "/cat-pleading.jpg",      // Initial cute cat pleading
  "/cat-pleading.jpg",      // Still pleading
  "/cat-desperate.jpg",     // Getting desperate
  "/cat-desperate.jpg",     // Very desperate
  "/cat-sad.jpg",           // Getting sad
  "/cat-crying-new.jpg",    // Starting to cry
  "/cat-crying-new.jpg",    // Full crying
]

const noTexts = [
  "No",
  "Are you sure?",
  "Pookie please",
  "You're breaking my heart",
  "I'll cry...",
  "Pretty please?",
  "Last chance!",
]

interface ValentineCardProps {
  onAccept: () => void
}

export function ValentineCard({ onAccept }: ValentineCardProps) {
  const [questionIndex, setQuestionIndex] = useState(0)
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 })
  const [isNoButtonEscaping, setIsNoButtonEscaping] = useState(false)
  const [isNoButtonAbsolute, setIsNoButtonAbsolute] = useState(false)

  const moveNoButton = useCallback(() => {
    const padding = 80
    const buttonWidth = 180
    const buttonHeight = 60
    
    const maxX = window.innerWidth - buttonWidth - padding
    const maxY = window.innerHeight - buttonHeight - padding
    
    const randomX = padding + Math.random() * (maxX - padding)
    const randomY = padding + Math.random() * (maxY - padding)

    setNoButtonPosition({ x: randomX, y: randomY })
    setIsNoButtonEscaping(true)
    setIsNoButtonAbsolute(true)

    if (questionIndex < catImages.length - 1) {
      setQuestionIndex((prev) => prev + 1)
    }
  }, [questionIndex])

  useEffect(() => {
    if (!isNoButtonAbsolute) return

    const handleMouseMove = (e: MouseEvent) => {
      const buttonX = noButtonPosition.x
      const buttonY = noButtonPosition.y
      const mouseX = e.clientX
      const mouseY = e.clientY
      
      const distance = Math.sqrt(
        Math.pow(mouseX - buttonX - 90, 2) + Math.pow(mouseY - buttonY - 30, 2)
      )
      
      if (distance < 120) {
        moveNoButton()
      }
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [isNoButtonAbsolute, noButtonPosition, moveNoButton])

  const yesButtonScale = 1 + questionIndex * 0.12

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center px-4 py-8">
      {/* Cute Cat Image with Pleading Animation */}
      <div className="mb-6 relative">
        {/* Sparkles around the cat */}
        <span className="absolute -top-2 -left-2 text-2xl animate-sparkle">✨</span>
        <span className="absolute -top-4 left-1/2 text-xl animate-sparkle-delay-1">⭐</span>
        <span className="absolute -top-2 -right-2 text-2xl animate-sparkle-delay-2">✨</span>
        <span className="absolute top-1/4 -left-6 text-lg animate-sparkle-delay-3">💫</span>
        <span className="absolute top-1/4 -right-6 text-lg animate-sparkle">💫</span>
        <span className="absolute bottom-1/4 -left-4 text-xl animate-sparkle-delay-2">⭐</span>
        <span className="absolute bottom-1/4 -right-4 text-xl animate-sparkle-delay-1">⭐</span>
        
        <Image
          src={catImages[questionIndex] || "/placeholder.svg"}
          alt="Cute cat asking please"
          width={280}
          height={280}
          className="object-contain drop-shadow-lg animate-cat-pleading"
          priority
        />
      </div>

      {/* Question Text - Pink Italic */}
      <h1 className="text-3xl md:text-4xl lg:text-5xl font-serif italic text-rose-600 mb-8 text-center text-balance">
        Will you be my Valentine?
      </h1>

      {/* Buttons Container */}
      <div className="flex items-center justify-center gap-4 flex-wrap">
        {/* Yes Button - Green */}
        <Button
          onClick={onAccept}
          className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-2xl md:text-3xl px-10 py-8 rounded-lg shadow-lg transition-all duration-300 hover:shadow-xl"
          style={{
            transform: `scale(${yesButtonScale})`,
          }}
        >
          Yes
        </Button>

        {/* No Button - Red (when not escaping) */}
        {!isNoButtonAbsolute && (
          <Button
            className="bg-red-600 hover:bg-red-700 text-white font-medium text-lg px-6 py-6 rounded-lg shadow-lg transition-all duration-300"
            onMouseEnter={moveNoButton}
            onTouchStart={moveNoButton}
          >
            {noTexts[0]}
          </Button>
        )}
      </div>

      {/* Running away message */}
      {isNoButtonEscaping && (
        <p className="mt-6 text-rose-400 text-sm animate-pulse">
          The button is running away from you!
        </p>
      )}

      {/* Floating No Button - Red, moves across entire screen */}
      {isNoButtonAbsolute && (
        <Button
          className="fixed bg-red-600 hover:bg-red-700 text-white font-medium px-6 py-6 rounded-lg shadow-xl z-50 transition-all duration-500 ease-out"
          style={{
            left: noButtonPosition.x,
            top: noButtonPosition.y,
            transform: `scale(${Math.max(0.6, 1 - questionIndex * 0.08)})`,
          }}
          onMouseEnter={moveNoButton}
          onTouchStart={moveNoButton}
        >
          {noTexts[Math.min(questionIndex, noTexts.length - 1)]}
        </Button>
      )}
    </div>
  )
}
