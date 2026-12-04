import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  ArrowLeft,
  MapPin,
  Calendar,
  Clock,
  Building2,
  Briefcase,
  ChevronRight,
  ExternalLink,
} from "lucide-react"
import { ProjectImageFallback } from "@/components/project-image-fallback"
import Link from "next/link"
import Image from "next/image"
import { notFound } from "next/navigation"
import { getWorkById, workExperiences } from "@/lib/data/work"
import { getWorkProjects } from "@/lib/data/projects"
import { calculateDuration, formatDateRange } from "@/lib/format"

export function generateStaticParams() {
  return workExperiences.map((work) => ({ id: work.id }))
}

export default async function WorkDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const work = getWorkById(id)

  if (!work) {
    notFound()
  }

  const workProjects = getWorkProjects(work.id)
  const { detail } = work

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Back Button */}
      <div className="mb-8">
        <Link href="/work">
          <Button variant="outline" size="sm">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Work Experience
          </Button>
        </Link>
      </div>

      <div className="max-w-5xl mx-auto">
        {/* Header Section */}
        <div className="mb-12">
          <div className="flex flex-col items-center text-center gap-5 mb-6">
            {/* Company Logo */}
            <div className="flex-shrink-0">
              <div className="w-24 h-24 md:w-28 md:h-28 relative rounded-xl overflow-hidden border-2 border-slate-200 dark:border-slate-700 bg-white shadow-md">
                <Image
                  src={work.logo}
                  alt={`${work.company} logo`}
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            {/* Header Info */}
            <div className="flex-1 w-full flex flex-col items-center">
              <div className="flex items-center justify-center gap-3 mb-2 flex-wrap">
                <h1 className="text-3xl md:text-4xl font-bold">{work.company}</h1>
                {!work.endDate && (
                  <Badge className="bg-teal-100 text-teal-800 dark:bg-teal-900 dark:text-teal-200">
                    Current Position
                  </Badge>
                )}
              </div>
              <p className="text-xl md:text-2xl font-semibold text-teal-600 dark:text-teal-400 mb-4">
                {work.role}
              </p>

              <div className="flex flex-wrap justify-center gap-4 text-sm text-slate-500 dark:text-slate-400">
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-1.5" />
                  <span>{formatDateRange(work.startDate, work.endDate)}</span>
                </div>
                <div className="flex items-center">
                  <Clock className="h-4 w-4 mr-1.5" />
                  <span>{calculateDuration(work.startDate, work.endDate)}</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 mr-1.5" />
                  <span>{work.location}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Technical Toolkit */}
          <div className="flex flex-col items-center gap-3 max-w-3xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Technical Toolkit</p>
            <div className="flex flex-wrap justify-center gap-2">
              {(detail.toolkit ?? work.technologies).map((tech, index) => (
                <Badge key={index} variant="secondary" className="bg-slate-100 dark:bg-slate-800 text-sm">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>
        </div>

        {/* About the Company */}
        <Card className="mb-8">
          <CardContent className="p-6 md:p-8">
            <h2 className="text-2xl font-bold mb-4 flex items-center">
              <Building2 className="mr-3 h-6 w-6 text-teal-600" />
              About {work.company}
            </h2>
            <div className="prose prose-slate dark:prose-invert max-w-none">
              {detail.about.map((paragraph, index) => (
                <p
                  key={index}
                  className={`text-slate-700 dark:text-slate-300 leading-relaxed${index < detail.about.length - 1 ? " mb-4" : ""}`}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* My Role */}
        <Card className="mb-8">
          <CardContent className="p-6 md:p-8">
            <h2 className="text-2xl font-bold mb-4 flex items-center">
              <Briefcase className="mr-3 h-6 w-6 text-teal-600" />
              My Role: {work.role}
            </h2>
            <div className="prose prose-slate dark:prose-invert max-w-none">
              {detail.role.map((paragraph, index) => (
                <p
                  key={index}
                  className={`text-slate-700 dark:text-slate-300 leading-relaxed${index < detail.role.length - 1 ? " mb-4" : ""}`}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </CardContent>
        </Card>

        {detail.spotlight && (
          <Card className="mb-8 overflow-hidden border-t-4 border-t-teal-600">
            <CardContent className="p-6 md:p-8">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-wider text-teal-600 dark:text-teal-400">{detail.spotlight.eyebrow}</p>
                  <h2 className="text-2xl md:text-3xl font-bold mt-2">{detail.spotlight.heading}</h2>
                </div>
                <Badge variant="outline" className="self-start sm:self-center border-teal-600 text-teal-700 dark:text-teal-300">{detail.spotlight.badge}</Badge>
              </div>
              <p className="text-slate-700 dark:text-slate-300 leading-relaxed">
                {detail.spotlight.body}
              </p>
            </CardContent>
          </Card>
        )}

        {detail.lists && detail.lists.length > 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {detail.lists.map((list) => (
              <Card key={list.heading}>
                <CardContent className="p-6 md:p-8">
                  <h2 className="text-2xl font-bold mb-5">{list.heading}</h2>
                  <ul className="space-y-4">
                    {list.items.map((item) => <li key={item} className="flex gap-3 text-slate-700 dark:text-slate-300 leading-relaxed"><span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-teal-600" />{item}</li>)}
                  </ul>
                  {list.note && <p className="text-sm text-slate-500 dark:text-slate-400 mt-6">{list.note}</p>}
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {detail.steps && (
          <Card className="mb-8">
            <CardContent className="p-6 md:p-8">
              <h2 className="text-2xl font-bold mb-5">{detail.steps.heading}</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {detail.steps.items.map((item, index) => <div key={item} className="rounded-lg bg-slate-50 dark:bg-slate-900 p-5"><p className="text-2xl font-bold text-teal-600 mb-2">0{index + 1}</p><p className="text-slate-700 dark:text-slate-300 leading-relaxed">{item}</p></div>)}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Projects Section */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold mb-6 flex items-center">
            <ExternalLink className="mr-3 h-6 w-6 text-teal-600" />
            Main projects at {work.company}
          </h2>

          {workProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {workProjects.map((project) => (
                <Link key={project.id} href={`/projects/${project.id}`} className="block group">
                  <Card className="h-full overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1">
                    <div className="h-48 relative">
                      <ProjectImageFallback
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <CardContent className="p-6">
                      <h3 className="text-xl font-bold mb-2 group-hover:text-teal-600 transition-colors">
                        {project.title}
                      </h3>
                      {project.work && (
                        <div className="flex flex-wrap gap-1.5 mb-3">
                          {project.work.technologies.slice(0, 4).map((tech, index) => (
                            <Badge
                              key={index}
                              variant="secondary"
                              className="bg-slate-100 dark:bg-slate-800 text-xs"
                            >
                              {tech}
                            </Badge>
                          ))}
                          {project.work.technologies.length > 4 && (
                            <Badge variant="secondary" className="bg-slate-100 dark:bg-slate-800 text-xs">
                              +{project.work.technologies.length - 4} more
                            </Badge>
                          )}
                        </div>
                      )}
                      <p className="text-slate-600 dark:text-slate-400 text-sm line-clamp-3">
                        {project.work?.summary.split(".").slice(0, 2).join(".") + "."}
                      </p>
                      <div className="mt-4 flex items-center text-sm text-teal-600 dark:text-teal-400 font-medium">
                        View Project Details
                        <ChevronRight className="ml-1 h-4 w-4" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-8 text-center">
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {detail.noProjectsMessage ?? "No projects have been added for this role yet. Check back soon!"}
                </p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}