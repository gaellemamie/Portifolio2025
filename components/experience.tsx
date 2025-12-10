"use client"

import { useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Briefcase, Calendar, Users } from "lucide-react"

export default function Experience() {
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
    <section id="experience" ref={sectionRef} className="py-16 md:py-24 scroll-mt-16">
      <div className="space-y-4 mb-12">
        <h2 className="animate-on-scroll opacity-0 text-3xl md:text-4xl font-bold">
          Experience & <span className="text-primary">Volunteering</span>
        </h2>
        <p className="animate-on-scroll opacity-0 text-muted-foreground max-w-2xl">
          My professional journey and volunteer work have shaped my skills and perspective.
        </p>
      </div>

      <div className="space-y-8">
        <div className="animate-on-scroll opacity-0">
          <h3 className="text-xl font-semibold mb-6 flex items-center">
            <Briefcase className="mr-2 h-5 w-5 text-primary" />
            Professional Experience
          </h3>
          <div className="space-y-6">
            <Card className="border-primary/20 bg-card/50 backdrop-blur-sm overflow-hidden">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                  <div>
                    <h4 className="text-lg font-medium">Technical Training Facilitator</h4>
                    <p className="text-muted-foreground">Microsoft Office Specialist Training</p>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>2 years experience</span>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <p>• Designed and delivered comprehensive training curriculum for Microsoft Excel and Word</p>
                  <p>• Created hands-on exercises targeting advanced functionalities</p>
                  <p>• Provided personalized instruction to users with varying technical proficiency levels</p>
                  <p>• Developed reference materials for post-training support and continued learning</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-primary/20 bg-card/50 backdrop-blur-sm overflow-hidden">
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
                  <div>
                    <h4 className="text-lg font-medium">Education and IT Support</h4>
                    <p className="text-muted-foreground">Academic Instruction</p>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Calendar className="h-4 w-4" />
                    <span>2 years tenure</span>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <p>• Leveraged teaching experience to develop exceptional communication skills</p>
                  <p>• Adapted technical explanations to suit various learning styles</p>
                  <p>• Provided first and second-tier technical support for faculty, staff, and students</p>
                  <p>• Resolved hardware failures, software configuration issues, and network connectivity problems</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="animate-on-scroll opacity-0">
          <h3 className="text-xl font-semibold mb-6 flex items-center">
            <Users className="mr-2 h-5 w-5 text-primary" />
            Volunteer Experience
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="border-primary/20 bg-card/50 backdrop-blur-sm overflow-hidden">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="text-lg font-medium">She Can Code</h4>
                  <Badge variant="outline" className="bg-primary/10 border-primary/20">
                    Front-end Development
                  </Badge>
                </div>
                <p className="text-sm mb-4">
                  Participated in comprehensive training program focused on front-end web development skills and
                  technologies.
                </p>
              </CardContent>
            </Card>

            <Card className="border-primary/20 bg-card/50 backdrop-blur-sm overflow-hidden">
              <CardContent className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="text-lg font-medium">COVID-19 Response</h4>
                  <Badge variant="outline" className="bg-primary/10 border-primary/20">
                    Community Support
                  </Badge>
                </div>
                <p className="text-sm mb-4">
                  Served as youth volunteer in my sector during COVID-19 periods, providing technical support for remote
                  learning solutions.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
