"use client"

import { useEffect, useState } from "react"

interface Particle {
  id: number
  left: number
  delay: number
  emoji: string
  rotation: number
}

const celebrationEmojis = ["💖", "💕", "💗", "✨", "🎉", "💝", "💘", "🩷", "💞", "🌟", "💓", "❤️"]

export function ConfettiExplosion() {
  const [particles, setParticles] = useState<Particle[]>([])

  useEffect(() => {
    const generatedParticles: Particle[] = []
    for (let i = 0; i < 50; i++) {
      generatedParticles.push({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 0.5,
        emoji: celebrationEmojis[Math.floor(Math.random() * celebrationEmojis.length)],
        rotation: Math.random() * 360,
      })
    }
    setParticles(generatedParticles)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-50">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute animate-confetti-fall text-2xl"
          style={{
            left: `${particle.left}%`,
            animationDelay: `${particle.delay}s`,
            transform: `rotate(${particle.rotation}deg)`,
          }}
        >
          {particle.emoji}
        </div>
      ))}
    </div>
  )
}
