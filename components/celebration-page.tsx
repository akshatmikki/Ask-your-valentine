"use client"

import { ConfettiExplosion } from "./confetti-explosion"
import Image from "next/image"

export function CelebrationPage() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center px-4 py-8 relative overflow-hidden">
      <ConfettiExplosion />

      {/* Happy Cat Image */}
      <div className="mb-6 relative z-10">
        <Image
          src="/cat-happy.jpg"
          alt="Happy cats celebrating"
          width={320}
          height={320}
          className="object-contain drop-shadow-2xl rounded-3xl animate-bounce"
          priority
        />
      </div>

      {/* Celebration Text */}
      <div className="text-center z-10">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-rose-500 mb-4 animate-pulse">
          Yaaay!
        </h1>
        
        <p className="text-xl md:text-2xl text-rose-600 font-serif italic mb-6 text-balance">
          You just made me the happiest person ever!
        </p>

        {/* Floating hearts */}
        <div className="flex justify-center gap-4 text-4xl mb-8">
          <span className="animate-wiggle inline-block">💕</span>
          <span className="animate-wiggle inline-block" style={{ animationDelay: "0.1s" }}>💖</span>
          <span className="animate-wiggle inline-block" style={{ animationDelay: "0.2s" }}>💗</span>
          <span className="animate-wiggle inline-block" style={{ animationDelay: "0.3s" }}>💘</span>
          <span className="animate-wiggle inline-block" style={{ animationDelay: "0.4s" }}>💝</span>
        </div>

        {/* Love message box */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 max-w-md mx-auto shadow-xl border-2 border-rose-200 mb-8">
          <p className="text-lg text-rose-700 italic text-balance">
            {"\"I knew you'd say yes! Now let's make this Valentine's Day unforgettable...\""}
          </p>
        </div>

        {/* Floating emojis row */}
        <div className="flex justify-center gap-6 text-3xl mb-8">
          <span className="animate-float-slow inline-block">🧸</span>
          <span className="animate-float-slow inline-block" style={{ animationDelay: "0.3s" }}>🌹</span>
          <span className="animate-float-slow inline-block" style={{ animationDelay: "0.6s" }}>🍫</span>
          <span className="animate-float-slow inline-block" style={{ animationDelay: "0.9s" }}>💌</span>
          <span className="animate-float-slow inline-block" style={{ animationDelay: "1.2s" }}>🎁</span>
        </div>

        {/* Footer */}
        <p className="text-rose-400 text-sm">
          Happy Valentine's Day! 💕
        </p>
      </div>
    </div>
  )
}
