"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import type { ButtonProps } from "@/components/ui/button"

interface BubbleButtonProps extends ButtonProps {
  children: React.ReactNode
}

export default function BubbleButton({ children, className, ...props }: BubbleButtonProps) {
  const [bubbles, setBubbles] = useState<{ id: number; x: number; y: number; size: number }[]>([])
  const buttonRef = useRef<HTMLButtonElement>(null)
  const bubbleIdRef = useRef(0)

  const createBubble = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!buttonRef.current) return

    const rect = buttonRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const size = Math.random() * 20 + 10

    const newBubble = {
      id: bubbleIdRef.current,
      x,
      y,
      size,
    }

    bubbleIdRef.current += 1
    setBubbles((prev) => [...prev, newBubble])

    // Remove bubble after animation completes
    setTimeout(() => {
      setBubbles((prev) => prev.filter((bubble) => bubble.id !== newBubble.id))
    }, 1000)
  }

  return (
    <Button ref={buttonRef} className={`bubble-btn ${className || ""}`} onMouseMove={createBubble} {...props}>
      <div className="bubble-container">
        {bubbles.map((bubble) => (
          <div
            key={bubble.id}
            className="bubble"
            style={{
              left: `${bubble.x}px`,
              top: `${bubble.y}px`,
              width: `${bubble.size}px`,
              height: `${bubble.size}px`,
            }}
          />
        ))}
      </div>
      {children}
    </Button>
  )
}
