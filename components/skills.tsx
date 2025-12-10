"use client"

import type React from "react"

import { useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Shield, Server, Code, Network, Database, Terminal } from "lucide-react"

export default function Skills() {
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
    <section id="skills" ref={sectionRef} className="py-16 md:py-24 scroll-mt-16">
      <div className="space-y-4 mb-12">
        <h2 className="animate-on-scroll opacity-0 text-3xl md:text-4xl font-bold">
          Skills & <span className="text-primary">Expertise</span>
        </h2>
        <p className="animate-on-scroll opacity-0 text-muted-foreground max-w-2xl">
          My technical skills and professional competencies that I bring to the table.
        </p>
      </div>

      <Tabs defaultValue="technical" className="animate-on-scroll opacity-0">
        <TabsList className="grid w-full grid-cols-2 mb-8">
          <TabsTrigger value="technical" className="text-sm md:text-base">
            Technical Skills
          </TabsTrigger>
          <TabsTrigger value="professional" className="text-sm md:text-base">
            Professional Skills
          </TabsTrigger>
        </TabsList>

        <TabsContent value="technical" className="space-y-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <SkillCard
              icon={<Network className="h-5 w-5 text-primary" />}
              title="Network Infrastructure"
              skills={[
                { name: "Cisco Networking", level: 90 },
                { name: "Network Administration", level: 85 },
                { name: "Huawei  Netwoking (Train the Trainer)", level: 80 },
                { name: "Connectivity Troubleshooting", level: 80 },
                { name: "Protocol Analysis", level: 75 },
              ]}
            />

            <SkillCard
              icon={<Shield className="h-5 w-5 text-primary" />}
              title="Cybersecurity"
              skills={[
                { name: "Security Fundamentals", level: 85 },
                { name: "Threat Mitigation", level: 80 },
                { name: "Access Control", level: 85 },
                { name: "Security Awareness", level: 90 },
              ]}
            />

            <SkillCard
              icon={<Terminal className="h-5 w-5 text-primary" />}
              title="Linux & Systems"
              skills={[
                { name: "Linux Administration", level: 90 },
                { name: "RedHat Enterprise 6/7", level: 85 },
                { name: "Ubuntu Server/Desktop", level: 80 },
                { name: "System Configuration", level: 75 },
              ]}
            />

            <SkillCard
              icon={<Server className="h-5 w-5 text-primary" />}
              title="System Administration"
              skills={[
                { name: "User Management", level: 90 },
                { name: "Service Configuration", level: 85 },
                { name: "Backup Solutions", level: 80 },
                { name: "Resource Management", level: 75 },
              ]}
            />

            <SkillCard
              icon={<Code className="h-5 w-5 text-primary" />}
              title="Development"
              skills={[
                { name: "Java Programming", level: 70 },
                { name: "Web Technologies (HTML/CSS)", level: 75 },
                { name: "Front-end Development", level: 65 },
                { name: "Version Control", level: 70 },
              ]}
            />

            <SkillCard
              icon={<Database className="h-5 w-5 text-primary" />}
              title="Database Systems"
              skills={[
                { name: "SQL Fundamentals", level: 75 },
                { name: "Database Design", level: 70 },
                { name: "Query Operations", level: 80 },
                { name: "Data Management", level: 75 },
              ]}
            />
          </div>
        </TabsContent>

        <TabsContent value="professional" className="space-y-8">
          <div className="grid gap-6 md:grid-cols-2">
            <Card className="border-primary/20 bg-card/50 backdrop-blur-sm overflow-hidden">
              <CardContent className="p-6">
                <h3 className="text-lg font-medium mb-4">Communication</h3>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <p className="text-sm font-medium">Technical Communication</p>
                      <p className="text-sm text-muted-foreground">90%</p>
                    </div>
                    <div className="skill-bar">
                      <div className="skill-progress bg-primary" style={{ width: "90%" }}></div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <p className="text-sm font-medium">Knowledge Transfer</p>
                      <p className="text-sm text-muted-foreground">85%</p>
                    </div>
                    <div className="skill-bar">
                      <div className="skill-progress bg-primary" style={{ width: "85%" }}></div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <p className="text-sm font-medium">Documentation</p>
                      <p className="text-sm text-muted-foreground">80%</p>
                    </div>
                    <div className="skill-bar">
                      <div className="skill-progress bg-primary" style={{ width: "80%" }}></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-primary/20 bg-card/50 backdrop-blur-sm overflow-hidden">
              <CardContent className="p-6">
                <h3 className="text-lg font-medium mb-4">Problem Solving</h3>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <p className="text-sm font-medium">Critical Thinking</p>
                      <p className="text-sm text-muted-foreground">90%</p>
                    </div>
                    <div className="skill-bar">
                      <div className="skill-progress bg-primary" style={{ width: "90%" }}></div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <p className="text-sm font-medium">Analytical Approach</p>
                      <p className="text-sm text-muted-foreground">85%</p>
                    </div>
                    <div className="skill-bar">
                      <div className="skill-progress bg-primary" style={{ width: "85%" }}></div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <p className="text-sm font-medium">Root Cause Analysis</p>
                      <p className="text-sm text-muted-foreground">80%</p>
                    </div>
                    <div className="skill-bar">
                      <div className="skill-progress bg-primary" style={{ width: "80%" }}></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </section>
  )
}

interface SkillCardProps {
  icon: React.ReactNode
  title: string
  skills: { name: string; level: number }[]
}

function SkillCard({ icon, title, skills }: SkillCardProps) {
  return (
    <Card className="border-primary/20 bg-card/50 backdrop-blur-sm overflow-hidden">
      <CardContent className="p-6">
        <div className="flex items-center space-x-2 mb-4">
          {icon}
          <h3 className="text-lg font-medium">{title}</h3>
        </div>
        <div className="space-y-3">
          {skills.map((skill, index) => (
            <div key={index} className="space-y-1">
              <div className="flex justify-between">
                <p className="text-sm font-medium">{skill.name}</p>
                <p className="text-sm text-muted-foreground">{skill.level}%</p>
              </div>
              <div className="skill-bar">
                <div className="skill-progress bg-primary" style={{ width: `${skill.level}%` }}></div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
