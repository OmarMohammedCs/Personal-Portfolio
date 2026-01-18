 
import { Skills } from '@/components/sections/skills'
import { FadeIn } from '@/components/animations/fade-in'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Mail, MapPin, Calendar, Briefcase } from 'lucide-react'
import Image from 'next/image'

export default function ProfilePage() {
  const experience = [
    {
      id: '1',
      title: 'Senior Full Stack Developer',
      company: 'TechCorp Inc.',
      period: '2021 - Present',
      description: [
        'Led development of microservices architecture',
        'Implemented CI/CD pipelines',
        'Mentored junior developers'
      ],
      technologies: ['Next.js', 'Node.js', 'AWS', 'Docker']
    },
    {
      id: '2',
      title: 'Full Stack Developer',
      company: 'StartupXYZ',
      period: '2019 - 2021',
      description: [
        'Built scalable web applications',
        'Integrated third-party APIs',
        'Improved application performance by 40%'
      ],
      technologies: ['React', 'Express', 'MongoDB']
    }
  ]

  return (
    <div className="container py-20">
      <FadeIn>
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Profile Info */}
          <div className="lg:col-span-1 space-y-8">
            <Card>
              <CardHeader className="text-center">
                <div className="relative w-32 h-32 mx-auto mb-4">
                  <div className="w-full h-full rounded-full bg-gradient-to-br from-primary to-blue-600 flex items-center justify-center text-3xl font-bold text-white">
                    JD
                  </div>
                </div>
                <CardTitle>John Developer</CardTitle>
                <CardDescription>Full Stack Developer</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span>john@example.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-muted-foreground" />
                  <span>San Francisco, CA</span>
                </div>
                <div className="flex items-center gap-3">
                  <Briefcase className="h-4 w-4 text-muted-foreground" />
                  <span>Open to opportunities</span>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Tech Stack</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {['Next.js', 'React', 'TypeScript', 'Node.js', 'Express', 'NestJS', 'MongoDB', 'PostgreSQL', 'Tailwind', 'Docker', 'AWS'].map((tech) => (
                    <Badge key={tech} variant="outline">
                      {tech}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - About & Experience */}
          <div className="lg:col-span-2 space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>About Me</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>
                  Passionate full-stack developer with 5+ years of experience building scalable web applications. 
                  Specialized in JavaScript/TypeScript ecosystem with expertise in both frontend and backend development.
                </p>
                <p>
                  I enjoy solving complex problems, optimizing performance, and creating exceptional user experiences. 
                  Always eager to learn new technologies and contribute to impactful projects.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Experience</CardTitle>
              </CardHeader>
              <CardContent>
                {/* <Timeline experiences={experience} /> */}
              </CardContent>
            </Card>

            <Skills />
          </div>
        </div>
      </FadeIn>
    </div>
  )
}