"use client"

import { useEffect, useState } from "react"

interface Heart {
  id: number
  left: number
  delay: number
  duration: number
  size: number
  emoji: string
}

const heartEmojis = ["💕", "💖", "💗", "💓", "💝", "💘", "❤️", "🩷", "💞", "💟", "🧸", "🐻", "✨", "⭐", "🌸", "🌹", "🎀"]

export function FloatingHearts() {
  const [hearts, setHearts] = useState<Heart[]>([])

  useEffect(() => {
    const generatedHearts: Heart[] = []
    for (let i = 0; i < 30; i++) {
      generatedHearts.push({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 5,
        duration: 8 + Math.random() * 8,
        size: 1 + Math.random() * 1.5,
        emoji: heartEmojis[Math.floor(Math.random() * heartEmojis.length)],
      })
    }
    setHearts(generatedHearts)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute animate-float"
          style={{
            left: `${heart.left}%`,
            animationDelay: `${heart.delay}s`,
            animationDuration: `${heart.duration}s`,
            fontSize: `${heart.size}rem`,
          }}
        >
          {heart.emoji}
        </div>
      ))}
    </div>
  )
}
