"use client";

import { ProjectCard } from "@/components/sections/projects-grid";
import { FadeIn } from "@/components/animations/fade-in";
import { useState } from "react";
import { Search, Filter } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { PROJECTS, categories, cn, type Project } from "@/lib/utils";

export default function ProjectsPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<(typeof categories)[number]>("all");
  const [techFilter, setTechFilter] = useState<string[]>([]);

  const allTechnologies = Array.from(
    new Set(PROJECTS.flatMap((project) => project.technologies))
  );

  const filteredProjects = PROJECTS.filter((project) => {
    const matchesSearch =
      project.title.toLowerCase().includes(search.toLowerCase()) ||
      project.description.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      activeCategory === "all" || project.category === activeCategory;

    const matchesTech =
      techFilter.length === 0 ||
      techFilter.some((tech) => project.technologies.includes(tech));

    return matchesSearch && matchesCategory && matchesTech;
  });

  const toggleTechFilter = (tech: string) => {
    setTechFilter((prev) =>
      prev.includes(tech) ? prev.filter((t) => t !== tech) : [...prev, tech]
    );
  };

  return (
    <div className="container py-20">
      <FadeIn>
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Projects</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            A collection of my recent work and contributions
          </p>
        </div>
      </FadeIn>

      <FadeIn delay={0.2}>
        <div className="mb-8 space-y-6">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search projects..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Category filter */}
          <div>
            <h3 className="text-sm font-medium mb-3 flex items-center">
              <Filter className="h-4 w-4 mr-2" />
              Category
            </h3>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={activeCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setActiveCategory(category)}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </Button>
              ))}
            </div>
          </div>

          {/* Tech stack filter */}
          <div>
            <h3 className="text-sm font-medium mb-3">Technologies</h3>
            <div className="flex flex-wrap gap-2">
              {allTechnologies.map((tech) => (
                <Button
                  key={tech}
                  variant={techFilter.includes(tech) ? "default" : "outline"}
                  size="sm"
                  onClick={() => toggleTechFilter(tech)}
                  className={cn(
                    techFilter.includes(tech) && "bg-primary text-primary-foreground"
                  )}
                >
                  {tech}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </FadeIn>

      {filteredProjects.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => (
            <FadeIn key={project.id} delay={0.3 + index * 0.1}>
              <ProjectCard project={project} />
            </FadeIn>
          ))}
        </div>
      ) : (
        <FadeIn delay={0.3}>
          <div className="text-center py-12">
            <h3 className="text-xl font-semibold mb-2">No projects found</h3>
            <p className="text-muted-foreground">
              Try adjusting your search or filters
            </p>
          </div>
        </FadeIn>
      )}
    </div>
  );
}
