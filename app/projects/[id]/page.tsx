import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import { ProjectImageFallback } from "@/components/project-image-fallback"
import Link from "next/link"
import { notFound } from "next/navigation"

import { projects, getProject } from "@/lib/data/projects"

export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const project = getProject(id)

  if (!project) {
    notFound()
  }

  // Find related projects (same category, excluding current project)
  const relatedProjects = projects.filter((p) => p.category === project.category && p.id !== project.id).slice(0, 3)

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-8">
        <Link href="/projects">
          <Button variant="outline" size="sm">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Projects
          </Button>
        </Link>
      </div>

      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold mb-6 text-center">{project.title}</h1>
        {project.githublink && (
          <div className="mb-6 flex justify-center"> {/* Added flex and justify-center */}
            <Button asChild variant="outline">
              <a href={project.githublink} target="_blank" rel="noopener noreferrer">
                View on GitHub
              </a>
            </Button>
          </div>
        )}
        <div className="mb-8 relative h-[300px] md:h-[400px] w-full rounded-lg overflow-hidden">
          <ProjectImageFallback
            src={project.image || "/placeholder.svg"}
            alt={project.title}
            fill
            className="object-cover"
          />
        </div>

        {project.technologies && (
          <div className="mb-8">
            <h2 className="text-xl font-semibold mb-3">Technologies Used</h2>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((tech, index) => (
                <Badge key={index} variant="secondary" className="bg-slate-100 dark:bg-slate-800 text-sm">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        )}

        <Card className="mb-12">
          <CardContent className="p-6 md:p-8">
            <h2 className="text-xl font-semibold mb-4">Project Overview</h2>
            <div className="prose prose-slate dark:prose-invert max-w-none">
              {project.description.split("\n").map((paragraph, idx) => (
                <p key={idx} className="mb-4 text-slate-700 dark:text-slate-300">
                  {paragraph}
                </p>
              ))}
            </div>
          </CardContent>
        </Card>

        {relatedProjects.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold mb-6">Related Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProjects.map((relatedProject) => (
                <Link href={`/projects/${relatedProject.id}`} key={relatedProject.id} className="block">
                  <Card className="h-full transition-all hover:shadow-md hover:-translate-y-1">
                    <div className="h-40 relative">
                      <ProjectImageFallback
                        src={relatedProject.image || "/placeholder.svg"}
                        alt={relatedProject.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-semibold line-clamp-2">{relatedProject.title}</h3>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
