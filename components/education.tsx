"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { GraduationCap, Calendar, MapPin } from "lucide-react"

export default function Education() {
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
    <section id="education" ref={sectionRef} className="py-16 md:py-24 scroll-mt-16">
      <div className="space-y-4 mb-12">
        <h2 className="animate-on-scroll opacity-0 text-3xl md:text-4xl font-bold">
          Education & <span className="text-primary">Qualifications</span>
        </h2>
        <p className="animate-on-scroll opacity-0 text-muted-foreground max-w-2xl">
          My academic journey has equipped me with a strong foundation in technology and problem-solving.
        </p>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        <Card className="animate-on-scroll opacity-0 overflow-hidden border-primary/20 bg-card/50 backdrop-blur-sm">
          <CardHeader className="bg-primary p-6">
            <div className="flex justify-between items-start">
              <CardTitle className="text-primary-foreground">Bachelor's Degree</CardTitle>
              <GraduationCap className="h-6 w-6 text-primary-foreground/80" />
            </div>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <div>
              <p className="font-medium">IT - Networks and Communication Systems</p>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span>Adventist University of Central Africa (AUCA)</span>
            </div>
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span>October 2018 - 2025</span> <br />
              <span> With Second Class Honors Upper Devision</span>
            </div>
            <div className="pt-2">
              <h4 className="font-medium mb-2">Key Coursework:</h4>
              <ul className="space-y-1 text-sm">
                <li>• Advanced Network Security</li>
                <li>• Enterprise Network Design</li>
                <li>• Linux System Administration</li>
                <li>• Database Management Systems</li>
                <li>• Network & system Administration</li>
                <li>• Programming langauges</li>
                <li>• Advanced Mathematics</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        <Card className="animate-on-scroll opacity-0 overflow-hidden border-primary/20 bg-card/50 backdrop-blur-sm">
          <CardHeader className="bg-primary p-6">
            <div className="flex justify-between items-start">
              <CardTitle className="text-primary-foreground">Advanced Level Certificate (A2)</CardTitle>
              <GraduationCap className="h-6 w-6 text-primary-foreground/80" />
            </div>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <div>
              <p className="font-medium">Mathematics, Physics, Chemistry, Entrepreneurship</p>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span>Stella Matutina</span>
            </div>
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span>January 2014 - December 2016</span>
            </div>
            <div className="pt-2">
              <h4 className="font-medium mb-2">Achievements:</h4>
              <ul className="space-y-1 text-sm">
                <li>• A2 in Mathematics, Physics and Chemistry</li>
                <li>• Participated in regional science competitions</li>
                <li>• Developed strong analytical and critical thinking skills</li>
              </ul>
            </div>
          </CardContent>
        </Card>

        <Card className="animate-on-scroll opacity-0 overflow-hidden border-primary/20 bg-card/50 backdrop-blur-sm">
          <CardHeader className="bg-primary p-6">
            <div className="flex justify-between items-start">
              <CardTitle className="text-primary-foreground">Ordinary Level Certificate</CardTitle>
              <GraduationCap className="h-6 w-6 text-primary-foreground/80" />
            </div>
          </CardHeader>
          <CardContent className="p-6 space-y-4">
            <div>
              <p className="font-medium">Comprehensive Education</p>
            </div>
            <div className="flex items-center space-x-2">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span>Stella Matutina</span>
            </div>
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span>January 2011 - December 2013</span>
            </div>
            <div className="pt-2">
              <h4 className="font-medium mb-2">Subjects:</h4>
              <ul className="space-y-1 text-sm">
                <li>• Mathematics, Physics, Biology, Chemistry</li>
                <li>• English, Computer Science, Geography</li>
                <li>• History, Kinyarwanda, Entrepreneurship</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
