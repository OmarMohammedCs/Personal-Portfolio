 
'use client'

import { FadeIn } from '@/components/animations/fade-in'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ArrowRight, Github, Linkedin, Mail } from 'lucide-react'
import { motion } from 'framer-motion'

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent" />
      
      <div className="container relative z-10 text-center">
        <FadeIn delay={0.2}>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center px-4 py-2 rounded-full border mb-8"
          >
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse mr-2" />
            <span className="text-sm">Open to opportunities</span>
          </motion.div>
        </FadeIn>
        
        <FadeIn delay={0.3}>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6">
            <span className="gradient-text">Full Stack</span> Developer
          </h1>
        </FadeIn>
        
        <FadeIn delay={0.4}>
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto">
            I build scalable web applications with modern technologies and clean code
          </p>
        </FadeIn>
        
        <FadeIn delay={0.5}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" asChild className="group">
              <Link href="/projects">
                View Projects
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" asChild>
              <Link href="/contact">
                <Mail className="mr-2 h-4 w-4" />
                Contact Me
              </Link>
            </Button>
          </div>
        </FadeIn>
        
        <FadeIn delay={0.6}>
          <div className="flex justify-center gap-6">
            <a href="https://github.com" target="_blank" rel="noopener noreferrer">
              <Github className="h-6 w-6 hover:text-primary transition-colors" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
              <Linkedin className="h-6 w-6 hover:text-primary transition-colors" />
            </a>
          </div>
        </FadeIn>
      </div>
      
      {/* Animated background elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  )
}