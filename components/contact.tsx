"use client"

import type React from "react"

import { useEffect, useRef, useState } from "react"
import BubbleButton from "@/components/bubble-button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react"

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null)
  const [formSubmitted, setFormSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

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

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real application, you would send the form data to a server
    console.log("Form submitted:", formData)
    setFormSubmitted(true)
    // Reset form after submission
    setTimeout(() => {
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      })
      setFormSubmitted(false)
    }, 3000)
  }

  return (
    <section id="contact" ref={sectionRef} className="py-16 md:py-24 scroll-mt-16">
      <div className="space-y-4 mb-12">
        <h2 className="animate-on-scroll opacity-0 text-3xl md:text-4xl font-bold">
          Get In <span className="text-primary">Touch</span>
        </h2>
        <p className="animate-on-scroll opacity-0 text-muted-foreground max-w-2xl">
          Feel free to reach out for collaborations, opportunities, or just to say hello!
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="animate-on-scroll opacity-0 space-y-6">
          <Card className="border-primary/20 bg-card/50 backdrop-blur-sm overflow-hidden">
            <CardContent className="p-6">
              <h3 className="text-xl font-medium mb-6">Contact Information</h3>

              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="bg-primary/10 p-2 rounded-full mt-1">
                    <Mail className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">Email</p>
                    <a
                      href="mailto:gaellemamy94@gmail.com"
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      gaellemamy94@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="bg-primary/10 p-2 rounded-full mt-1">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">Phone</p>
                    <a href="tel:+250785351610" className="text-muted-foreground hover:text-primary transition-colors">
                      +250 785 351 610
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <div className="bg-primary/10 p-2 rounded-full mt-1">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium">Location</p>
                    <p className="text-muted-foreground">
                      Gasabo District, Kinyinya Sector
                      <br />
                      Kigali, Rwanda
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t">
                <h4 className="font-medium mb-3">Professional References</h4>
                <div className="space-y-3">
                  <div>
                    <p className="font-medium">Mugisha Fabrice</p>
                    <p className="text-sm text-muted-foreground">Tel: +250 788 302719</p>
                    <p className="text-sm text-muted-foreground">E-mail: mufabi12@gmail.com</p>
                    <p className="text-sm text-muted-foreground">Network Support specialist, Denali Advenced Integration</p>

                  </div>
                  <div>
                    <p className="font-medium">Richard Buregeya</p>
                    <p className="text-sm text-muted-foreground">Tel: +250 788 754 541</p>
                  </div>
                  <div>
                    <p className="font-medium">Niyodusenga Peter</p>
                    <p className="text-sm text-muted-foreground">Tel: +1 (945) 306‑3277</p>
                    <p className="text-sm text-muted-foreground">E-mail: petero.niyodusenga@auca.ac.rw</p>
                    <p className="text-sm text-muted-foreground">Network and cyberSecurity Consultant,TekPro solutions</p>

                  </div>
                </div>
                <p className="font-medium">MUHAMED Adam</p>
                    <p className="text-sm text-muted-foreground">Tel: +250788962956</p>
                    <p className="text-sm text-muted-foreground">E-mail:mohadams603@gmail.com</p>
                    <p className="text-sm text-muted-foreground">Technical Support Specialist, Teknowledge</p>

                    </div>
                   
                <p className="font-medium">Joe Du Broy</p>
                    <p className="text-sm text-muted-foreground">Tel: +1-819-271-5339</p>
                    <p className="text-sm text-muted-foreground">E-mail:joel@vmslabs.com</p>
                    <p className="text-sm text-muted-foreground">Sales and IT Manager,Vms labs</p>
            </CardContent>
          </Card>
        </div>

        <div className="animate-on-scroll opacity-0">
          <Card className="border-primary/20 bg-card/50 backdrop-blur-sm overflow-hidden">
            <CardContent className="p-6">
              <h3 className="text-xl font-medium mb-6">Send Me a Message</h3>

              {formSubmitted ? (
                <div className="flex flex-col items-center justify-center py-8 text-center">
                  <div className="bg-primary/10 p-4 rounded-full mb-4">
                    <CheckCircle className="h-10 w-10 text-primary" />
                  </div>
                  <h4 className="text-lg font-medium mb-2">Message Sent!</h4>
                  <p className="text-muted-foreground">
                    Thank you for reaching out. I'll get back to you as soon as possible.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label htmlFor="name" className="text-sm font-medium">
                        Your Name
                      </label>
                      <Input
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Doe"
                        required
                        className="bg-background/50 border-muted"
                      />
                    </div>
                    <div className="space-y-2">
                      <label htmlFor="email" className="text-sm font-medium">
                        Your Email
                      </label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="john@example.com"
                        required
                        className="bg-background/50 border-muted"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="subject" className="text-sm font-medium">
                      Subject
                    </label>
                    <Input
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="How can I help you?"
                      required
                      className="bg-background/50 border-muted"
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="message" className="text-sm font-medium">
                      Message
                    </label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Your message here..."
                      required
                      className="bg-background/50 border-muted min-h-[120px]"
                    />
                  </div>

                  <BubbleButton type="submit" className="w-full bg-primary hover:bg-primary/80 text-primary-foreground">
                    <Send className="mr-2 h-4 w-4" /> Send Message
                  </BubbleButton>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
