"use client"

import { useEffect, useRef } from "react"
import BubbleButton from "@/components/bubble-button"
import { Card, CardContent } from "@/components/ui/card"
import { FileText, Download, Award } from "lucide-react"

export default function Resume() {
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
    <section id="resume" ref={sectionRef} className="py-16 md:py-24 scroll-mt-16">
      <div className="space-y-4 mb-12">
        <h2 className="animate-on-scroll opacity-0 text-3xl md:text-4xl font-bold">
          Resume & <span className="text-primary">Certifications</span>
        </h2>
        <p className="animate-on-scroll opacity-0 text-muted-foreground max-w-2xl">
          Download my resume and explore my professional certifications.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="animate-on-scroll opacity-0">
          <Card className="border-primary/20 bg-card/50 backdrop-blur-sm overflow-hidden h-full">
            <CardContent className="p-6 flex flex-col h-full">
              <div className="flex items-center space-x-2 mb-6">
                <FileText className="h-5 w-5 text-primary" />
                <h3 className="text-lg font-medium">Resume & CV</h3>
              </div>


              <p className="text-muted-foreground mb-6 flex-grow">
                Download my detailed resume to learn more about my professional experience, education, and skills in
                networks, systems, and cybersecurity.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-auto">
                <a href="/" download="UWINEZA_MAMIE_CV.pdf" className="w-full">
                  <BubbleButton className="w-full bg-primary hover:bg-primary/80 text-primary-foreground">
                    <Download className="mr-2 h-4 w-4" /> Download CV
                  </BubbleButton>
                </a>
                <a href="/gaelle-resume.pdf" download="UWINEZA_MAMIE_Resume.pdf" className="w-full">
                  <BubbleButton
                    variant="outline"
                    className="w-full border-primary hover:bg-primary/10 transition-colors"
                  >
                    <Download className="mr-2 h-4 w-4" /> Download Resume
                  </BubbleButton>
                </a>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="animate-on-scroll opacity-0">
          <Card className="border-primary/20 bg-card/50 backdrop-blur-sm overflow-hidden h-full">
            <CardContent className="p-6 h-full">
              <div className="flex items-center space-x-2 mb-6">
                <Award className="h-5 w-5 text-primary" />
                <h3 className="text-lg font-medium">Certifications</h3>
              </div>
              <a 
  href="https://drive.google.com/drive/folders/1Ut9n7WkKj-DXXyUTpBtw713uH_5YZ95Q" 
  target="_blank" 
  rel="noopener noreferrer"
  className="text-blue-500 hover:text-blue-700 underline"  
>
  Access my certificates on Google Drive 
</a>

              <div className="space-y-4">
                <div className="p-3 bg-primary/10 rounded-lg">
                  <h4 className="font-medium">Cisco Networking Academy</h4>
                  <ul className="mt-2 space-y-1 text-sm">
                    <li>• CCNA 1: Introduction to Networks</li>
                    <li>• CCNA 2: Switching, Routing, and Wireless Essentials</li>
                    <li>• CCNA 3: Enterprise Networking, Security, and Automation</li>
                  </ul>
                </div>

                <div className="p-3 bg-primary/10 rounded-lg">
                  <h4 className="font-medium">Linux & System Administration</h4>
                  <ul className="mt-2 space-y-1 text-sm">
                    <li>• Linux (NDG1) Certificate of Completion</li>
                    <li>• Network Operations 1 & 2</li>
                    <li>•Software innovation Center from AUCA innovation Center</li>

                  </ul>
                </div>

                <div className="p-3 bg-primary/10 rounded-lg">
                  <h4 className="font-medium">Cybersecurity</h4>
                  <ul className="mt-2 space-y-1 text-sm">
                    <li>• AFRETEC Cybersecurity Certificate</li>
                    <li>• Internet Society Certificates (1 & 2)</li>
                    <li>• Netcad by Cisco Networking Academy</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
