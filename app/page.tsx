"use client"

import { useState } from "react"
import { FloatingHearts } from "@/components/floating-hearts"
import { ValentineCard } from "@/components/valentine-card"
import { CelebrationPage } from "@/components/celebration-page"

export default function ValentinePage() {
  const [accepted, setAccepted] = useState(false)

  return (
    <main className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-b from-pink-100 via-pink-50 to-white">
      <FloatingHearts />

      {!accepted ? (
        <div className="relative z-10 w-full px-4">
          <ValentineCard onAccept={() => setAccepted(true)} />
        </div>
      ) : (
        <CelebrationPage />
      )}
    </main>
  )
}
