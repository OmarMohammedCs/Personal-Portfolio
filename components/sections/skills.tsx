 
'use client'

import { ProgressBar } from '@/components/ui/progress-bar'
import { FadeIn } from '@/components/animations/fade-in'

import { useState } from 'react'
import { cn, SKILLS } from '@/lib/utils'

const categories = ['all', 'backend', 'frontend', 'database', 'tool']

export function Skills() {
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredSkills = SKILLS.filter(skill =>
    activeCategory === 'all' ||
    (skill as any).category === activeCategory
  )

  return (
    <section className="container py-20">
      <FadeIn>
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Technical Skills
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Proficiency in modern web development technologies and tools
          </p>
        </div>
      </FadeIn>

      <FadeIn delay={0.2}>
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "px-4 py-2 rounded-full text-sm font-medium transition-colors",
                activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              )}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>
      </FadeIn>

      <div className="grid md:grid-cols-2 gap-8">
        {filteredSkills.map((skill, index) => (
          <FadeIn key={skill.name} delay={0.3 + index * 0.05}>
            <ProgressBar
              value={skill.level}
              label={skill.name}
              className="animate-slide-up"
            />
          </FadeIn>
        ))}
      </div>
    </section>
  )
}