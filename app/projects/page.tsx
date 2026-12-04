import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ProjectImageFallback } from "@/components/project-image-fallback"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"

import { projects, getProjectsByCategory, type Project } from "@/lib/data/projects"

export default function ProjectsPage() {
  // Filter projects by category
  const featuredProjects = projects.filter((project) => project.category === "featured")
  const mlopsProjects = getProjectsByCategory("mle")
  const datascienceProjects = getProjectsByCategory("datascience")
  const csProjects = getProjectsByCategory("computerscience")
  const workProjects = getProjectsByCategory("work")

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-4 text-center">Projects</h1>
      <p className="text-center max-w-2xl mx-auto mb-12 text-slate-600 dark:text-slate-400">
        A showcase of my technical projects spanning data science, machine learning, and computer science.
      </p>

      <Tabs defaultValue="featured" className="w-full mb-12">
        <TabsList className="grid w-full grid-cols-3 md:grid-cols-5 mb-8">
          <TabsTrigger value="featured">Featured</TabsTrigger>
          <TabsTrigger value="work">Work</TabsTrigger>
          <TabsTrigger value="mle">MLE</TabsTrigger>
          <TabsTrigger value="datascience">Data Science</TabsTrigger>
          <TabsTrigger value="computerscience">CS</TabsTrigger>
        </TabsList>

        <TabsContent value="featured" className="mt-6">
          <div className="grid grid-cols-1 gap-8">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} featured={false} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="work" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {workProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="mle" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {mlopsProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="datascience" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {datascienceProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="computerscience" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {csProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

function ProjectCard({ project, featured = false }: { project: Project; featured?: boolean }) {
  return (
    <Card
      className={`overflow-hidden transition-all hover:shadow-lg ${featured ? "border-teal-500 dark:border-teal-700" : ""}`}
    >
      <div className={`${featured ? "md:grid md:grid-cols-2 gap-6" : ""}`}>
        <div className={`h-64 relative ${featured ? "md:h-full" : ""}`}>
          <ProjectImageFallback
            src={project.image || "/placeholder.svg"}
            alt={project.title}
            fill
            className="object-cover"
          />
        </div>
        <CardContent className={`p-6 ${featured ? "md:p-8" : ""}`}>
          <h3 className={`${featured ? "text-2xl" : "text-xl"} font-bold mb-3`}>{project.title}</h3>

          {project.technologies && (
            <div className="flex flex-wrap gap-2 mb-4">
              {project.technologies.slice(0, featured ? 8 : 5).map((tech, index) => (
                <Badge key={index} variant="secondary" className="bg-slate-100 dark:bg-slate-800">
                  {tech}
                </Badge>
              ))}
              {project.technologies.length > (featured ? 8 : 5) && (
                <Badge variant="secondary" className="bg-slate-100 dark:bg-slate-800">
                  +{project.technologies.length - (featured ? 8 : 5)} more
                </Badge>
              )}
            </div>
          )}

          <p className={`text-slate-600 dark:text-slate-400 ${featured ? "" : "line-clamp-4"}`}>
            {featured ? (project.summary ?? project.description) : (project.summary ?? project.description).split(".").slice(0, 3).join(".") + "."}
          </p>

          {!featured && (
            <div className="mt-4">
              <Link href={`/projects/${project.id}`}>
                <Button variant="outline" size="sm" className="mt-2">
                  View Details <ChevronRight className="ml-1 h-4 w-4" />
                </Button>
              </Link>
            </div>
          )}
        </CardContent>
      </div>
    </Card>
  )
}
