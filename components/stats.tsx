"use client"

import { useEffect, useRef } from "react"

export default function Stats() {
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
    <section id="stats" ref={sectionRef} className="py-16 md:py-24 scroll-mt-16">
      <div className="stats-grid">
        <div className="stat-item animate-on-scroll opacity-0">
          <div className="stat-number code-like">5+</div>
          <div className="stat-label">Years of IT Experience</div>
        </div>

        <div className="stat-item animate-on-scroll opacity-0">
          <div className="stat-number code-like">10+</div>
          <div className="stat-label">Certifications in Networks & Cybersecurity</div>
        </div>

        <div className="stat-item animate-on-scroll opacity-0">
          <div className="stat-number code-like">3</div>
          <div className="stat-label">Languages Spoken Fluently</div>
        </div>

        <div className="stat-item animate-on-scroll opacity-0">
          <div className="stat-number code-like">20+</div>
          <div className="stat-label">Projects Successfully Completed</div>
        </div>
      </div>
    </section>
  )
}
