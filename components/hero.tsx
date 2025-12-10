"use client"

import { useEffect, useRef } from "react"
import BubbleButton from "@/components/bubble-button"
import { ArrowDown, Download, Linkedin, Github, Twitter } from "lucide-react"
import Image from "next/image"

export default function Hero() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-in")
          }
        })
      },
      { threshold: 0.1 },
    )

    const elements = sectionRef.current?.querySelectorAll(".animate-on-scroll")
    elements?.forEach((el) => observer.observe(el))

    return () => {
      elements?.forEach((el) => observer.unobserve(el))
    }
  }, [])

  return (
    <section id="home" ref={sectionRef} className="min-h-screen flex flex-col justify-center pt-16 pb-8">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div className="space-y-6 order-2 md:order-1">
          <div className="animate-on-scroll opacity-0">
            <p className="text-primary font-medium mb-2 tech-text">Networks & Cybersecurity Professional</p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              Hello, I'm <br />
              <span className="text-primary glow-text">UWINEZA MAMIE</span>
            </h1>
          </div>

          <p className="animate-on-scroll opacity-0 text-lg text-muted-foreground max-w-md">
            Detail-oriented IT professional specializing in Networks, Systems, and Cybersecurity based in Kigali,
            Rwanda.
          </p>

          <div className="animate-on-scroll opacity-0 flex flex-wrap gap-3">
            <a href="https://www.linkedin.com/in/kimenyi89uwineza-mamie-942458263/" target="_blank" rel="noopener noreferrer">
              <BubbleButton
                className="bg-primary hover:bg-primary/80 text-primary-foreground"
                // onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                Connect with me
              </BubbleButton>
            </a>
            <a href="/gaelle-resume.pdf" download="UWINEZA_MAMIE_Resume.pdf">
              <BubbleButton variant="outline" className="border-primary hover:bg-primary/10 transition-colors">
                <Download className="mr-2 h-4 w-4" /> Download Resume
              </BubbleButton>
            </a>
          </div>

          <div className="animate-on-scroll opacity-0 pt-4 flex items-center space-x-4">
            <a href="https://www.linkedin.com/in/kimenyi89uwineza-mamie-942458263/" className="text-muted-foreground hover:text-primary transition-colors">
              <Linkedin className="h-5 w-5" />
              <span className="sr-only">LinkedIn</span>
            </a>
            <a href="https://github.com/Gaellemamy" className="text-muted-foreground hover:text-primary transition-colors">
              <Github className="h-5 w-5" />
              <span className="sr-only">GitHub</span>
            </a>
            {/* <a href="#" className="text-muted-foreground hover:text-primary transition-colors">
              <Twitter className="h-5 w-5" />
              <span className="sr-only">Twitter</span>
            </a> */}
          </div>
        </div>

        <div className="animate-on-scroll opacity-0 flex justify-center order-1 md:order-2">
          <div className="circular-image-border">
            <div className="crossing-lines"></div>
            <div className="crossing-lines crossing-line-2"></div>
            <div className="circular-image h-[300px] w-[300px] md:h-[400px] md:w-[400px]">
              <Image
                src="/gaelle.jpeg"
                alt="UWINEZA MAMIE"
                width={400}
                height={400}
                className="object-cover w-full h-full"
                priority
              />
            </div>
          </div>
        </div>
      </div>

      <div className="animate-on-scroll opacity-0 mt-16 md:mt-24 flex justify-center">
        <button
          onClick={() => document.getElementById("stats")?.scrollIntoView({ behavior: "smooth" })}
          aria-label="Scroll down"
          className="flex items-center justify-center h-10 w-10 rounded-full border border-primary animate-pulse-slow"
        >
          <ArrowDown className="h-5 w-5 text-primary" />
        </button>
      </div>
    </section>
  )
}
