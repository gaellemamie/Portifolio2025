"use client"

import { useState, useEffect } from "react"
import BubbleButton from "@/components/bubble-button"
import { Shield, Menu, X } from "lucide-react"

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const scrollToSection = (id: string) => {
    setIsOpen(false)
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-background/80 backdrop-blur-md shadow-md" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <Shield className="h-6 w-6 text-primary" />
            <span className="font-bold text-lg tracking-tight">
              UWINEZA<span className="text-primary">.</span>
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <button
              onClick={() => scrollToSection("home")}
              className="text-sm font-medium hover:text-primary transition-colors animated-underline"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("skills")}
              className="text-sm font-medium hover:text-primary transition-colors animated-underline"
            >
              Skills
            </button>
            <button
              onClick={() => scrollToSection("experience")}
              className="text-sm font-medium hover:text-primary transition-colors animated-underline"
            >
              Experience
            </button>
            <button
              onClick={() => scrollToSection("education")}
              className="text-sm font-medium hover:text-primary transition-colors animated-underline"
            >
              Education
            </button>
            <button
              onClick={() => scrollToSection("resume")}
              className="text-sm font-medium hover:text-primary transition-colors animated-underline"
            >
              Resume
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="text-sm font-medium hover:text-primary transition-colors animated-underline"
            >
              Contact
            </button>
            <a href="https://www.linkedin.com/in/kimenyi89uwineza-mamie-942458263/" target="_blank" rel="noopener noreferrer">
            <BubbleButton
              // onClick={() => scrollToSection("contact")}
              className="bg-primary hover:bg-primary/80 text-primary-foreground"
            >
              Connect
            </BubbleButton>
            </a>
          </div>

          {/* Mobile Navigation Toggle */}
          <div className="flex md:hidden items-center">
            <BubbleButton variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </BubbleButton>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {isOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-sm border-b">
          <div className="container mx-auto px-4 py-3 space-y-1">
            <button
              onClick={() => scrollToSection("home")}
              className="block w-full text-left px-3 py-2 rounded-md hover:bg-muted transition-colors"
            >
              Home
            </button>
            <button
              onClick={() => scrollToSection("skills")}
              className="block w-full text-left px-3 py-2 rounded-md hover:bg-muted transition-colors"
            >
              Skills
            </button>
            <button
              onClick={() => scrollToSection("experience")}
              className="block w-full text-left px-3 py-2 rounded-md hover:bg-muted transition-colors"
            >
              Experience
            </button>
            <button
              onClick={() => scrollToSection("education")}
              className="block w-full text-left px-3 py-2 rounded-md hover:bg-muted transition-colors"
            >
              Education
            </button>
            <button
              onClick={() => scrollToSection("resume")}
              className="block w-full text-left px-3 py-2 rounded-md hover:bg-muted transition-colors"
            >
              Resume
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="block w-full text-left px-3 py-2 rounded-md hover:bg-muted transition-colors"
            >
              Contact
            </button>
          </div>
        </div>
      )}
    </nav>
  )
}
