"use client"

import { useState } from "react"
import Image from "next/image"
import { Award, ExternalLink, ChevronDown, ChevronUp } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import type { CertificationProvider } from "@/lib/data/certifications"

/** How many certifications a provider card shows before "Show all". */
const VISIBLE = 3

const formatDate = (date: string) =>
  date.length === 4
    ? date
    : new Date(date + "T00:00:00").toLocaleDateString("en-US", { month: "short", year: "numeric" })

function ProviderCard({ provider }: { provider: CertificationProvider }) {
  const [expanded, setExpanded] = useState(false)
  const count = provider.certifications.length
  const shown = expanded ? provider.certifications : provider.certifications.slice(0, VISIBLE)

  return (
    <Card className="transition-all hover:shadow-md">
      <CardContent className="p-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 relative rounded-lg overflow-hidden border border-slate-200 dark:border-slate-700 bg-white flex-shrink-0 flex items-center justify-center">
            {provider.logo ? (
              <Image src={provider.logo} alt={`${provider.name} logo`} fill className="object-cover" />
            ) : (
              <Award className="h-6 w-6 text-teal-600" />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-bold">{provider.name}</h3>
            {provider.issuer && <p className="text-sm text-slate-500 dark:text-slate-400">{provider.issuer}</p>}
          </div>
          <Badge variant="secondary" className="hidden sm:inline-flex bg-slate-100 dark:bg-slate-800 flex-shrink-0">
            {count} certification{count !== 1 ? "s" : ""}
          </Badge>
        </div>

        <ul className="divide-y divide-slate-200 dark:divide-slate-800">
          {shown.map((cert) => (
            <li key={cert.name} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 py-3">
              <div className="min-w-0">
                <p className="font-medium text-slate-800 dark:text-slate-200">{cert.name}</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Issued {formatDate(cert.issued)}
                  {cert.expires && <> · Valid until {formatDate(cert.expires)}</>}
                </p>
                {cert.description && (
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">{cert.description}</p>
                )}
              </div>
              {cert.url && (
                <a
                  href={cert.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-sm font-medium text-teal-600 dark:text-teal-400 hover:underline flex-shrink-0"
                >
                  Verify <ExternalLink className="ml-1 h-3.5 w-3.5" />
                </a>
              )}
            </li>
          ))}
        </ul>

        {count > VISIBLE && (
          <button
            type="button"
            onClick={() => setExpanded(!expanded)}
            className="mt-3 inline-flex items-center text-sm font-medium text-teal-600 dark:text-teal-400 hover:underline"
          >
            {expanded ? (
              <>
                Show less <ChevronUp className="ml-1 h-4 w-4" />
              </>
            ) : (
              <>
                Show all ({count}) <ChevronDown className="ml-1 h-4 w-4" />
              </>
            )}
          </button>
        )}
      </CardContent>
    </Card>
  )
}

export function Certifications({ providers }: { providers: CertificationProvider[] }) {
  return (
    <div className="space-y-6">
      {providers.map((provider) => (
        <ProviderCard key={provider.id} provider={provider} />
      ))}
    </div>
  )
}
