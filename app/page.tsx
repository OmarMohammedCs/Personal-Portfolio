 
import { Hero } from '@/components/sections/hero'
import { Skills } from '@/components/sections/skills'
import { FadeIn } from '@/components/animations/fade-in'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { ArrowRight, Code, Server, Database, Layout } from 'lucide-react'

export default function Home() {
  return (
    <>
      <Hero />
      
      <section className="container py-20">
        <FadeIn delay={0.2}>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Full Stack Expertise
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Building scalable applications with modern technologies and best practices
            </p>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {[
            { icon: Layout, title: 'Frontend', desc: 'React, Next.js, TypeScript' },
            { icon: Server, title: 'Backend', desc: 'Node.js, Express, NestJS' },
            { icon: Database, title: 'Databases', desc: 'MongoDB, PostgreSQL, Redis' },
            { icon: Code, title: 'Tools', desc: 'Docker, AWS, Git, CI/CD' },
          ].map((item, index) => (
            <FadeIn key={item.title} delay={0.3 + index * 0.1}>
              <div className="p-6 rounded-xl border bg-card hover:border-primary transition-all duration-300">
                <item.icon className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.6}>
          <div className="text-center">
            <Button size="lg" asChild>
              <Link href="/projects" className="group">
                View All Projects
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
          </div>
        </FadeIn>
      </section>

      <Skills />
    </>


  )
}