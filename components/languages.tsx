"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { LanguagesIcon } from "lucide-react"

export default function Languages() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const elements = entry.target.querySelectorAll(".animate-on-scroll")
            elements.forEach((el, index) => {
              setTimeout(() => {
                el.classList.add("animate-slide-up")
              }, index * 150)
            })
          }
        })
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  return (
    <section id="languages" ref={sectionRef} className="py-16 md:py-24 scroll-mt-16">
      <div className="space-y-4 mb-12">
        <h2 className="animate-on-scroll opacity-0 text-3xl md:text-4xl font-bold">
          Language <span className="text-primary">Proficiency</span>
        </h2>
        <p className="animate-on-scroll opacity-0 text-muted-foreground max-w-2xl">
          My language skills for effective communication across diverse audiences.
        </p>
      </div>

      <div className="animate-on-scroll opacity-0 max-w-3xl mx-auto">
        <Card className="border-primary/20 bg-card/50 backdrop-blur-sm overflow-hidden">
          <CardContent className="p-6">
            <div className="flex items-center space-x-2 mb-6">
              <LanguagesIcon className="h-5 w-5 text-primary" />
              <h3 className="text-lg font-medium">Language Proficiency</h3>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between">
                  <div>
                    <p className="font-medium">English</p>
                    <p className="text-sm text-muted-foreground">Professional Proficiency</p>
                  </div>
                  <div className="flex space-x-1">
                    <span className="h-4 w-4 rounded-full bg-primary"></span>
                    <span className="h-4 w-4 rounded-full bg-primary"></span>
                    <span className="h-4 w-4 rounded-full bg-primary"></span>
                    <span className="h-4 w-4 rounded-full bg-primary"></span>
                    <span className="h-4 w-4 rounded-full bg-primary"></span>
                  </div>
                </div>
                <div className="skill-bar">
                  <div className="skill-progress bg-primary" style={{ width: "100%" }}></div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <div>
                    <p className="font-medium">French</p>
                    <p className="text-sm text-muted-foreground">Professional Proficiency</p>
                  </div>
                  <div className="flex space-x-1">
                    <span className="h-4 w-4 rounded-full bg-primary"></span>
                    <span className="h-4 w-4 rounded-full bg-primary"></span>
                    <span className="h-4 w-4 rounded-full bg-primary"></span>
                    <span className="h-4 w-4 rounded-full bg-primary"></span>
                    <span className="h-4 w-4 rounded-full bg-primary"></span>
                  </div>
                </div>
                <div className="skill-bar">
                  <div className="skill-progress bg-primary" style={{ width: "100%" }}></div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <div>
                    <p className="font-medium">Kinyarwanda</p>
                    <p className="text-sm text-muted-foreground">Native Fluency</p>
                  </div>
                  <div className="flex space-x-1">
                    <span className="h-4 w-4 rounded-full bg-primary"></span>
                    <span className="h-4 w-4 rounded-full bg-primary"></span>
                    <span className="h-4 w-4 rounded-full bg-primary"></span>
                    <span className="h-4 w-4 rounded-full bg-primary"></span>
                    <span className="h-4 w-4 rounded-full bg-primary"></span>
                  </div>
                </div>
                <div className="skill-bar">
                  <div className="skill-progress bg-primary" style={{ width: "100%" }}></div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
