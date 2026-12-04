// Single source of truth for professional certifications.
//
// Certifications are grouped by provider, so each provider gets one card on the
// site no matter how many certifications it has. To add a certification from an
// existing provider, add a line to that provider's `certifications`. To add a new
// provider, add a new entry with its logo in public/images/.
// Dates are "YYYY-MM-DD" (or just "YYYY" if that is all you know); leave out
// `expires` if the certification does not expire.

export type Certification = {
  name: string
  issued: string
  expires?: string
  credentialId?: string
  /** Public verification page. */
  url?: string
  /** Optional one or two lines about what the certification covers. */
  description?: string
}

export type CertificationProvider = {
  id: string
  name: string
  /** Who issues the certificates, if different from the provider name. */
  issuer?: string
  /** Logo in public/images/. Without one, a generic certificate icon is shown. */
  logo?: string
  certifications: Certification[]
}

export const certificationProviders: CertificationProvider[] = [
  {
    id: "databricks",
    name: "Databricks",
    issuer: "Databricks Academy",
    logo: "/images/databricks.png",
    certifications: [
      {
        name: "Databricks Certified Generative AI Engineer Associate",
        issued: "2026-10-28",
        expires: "2028-10-28",
        credentialId: "198509506",
        url: "https://credentials.databricks.com/1e84dbb2-5964-4fd6-b300-7ba415dac178",
      },
    ],
  },
  {
    id: "codecademy",
    name: "Codecademy",
    logo: "/images/codecademy.png",
    certifications: [
      {
        name: "Full-Stack Engineer Certification",
        issued: "2023-05-16",
        credentialId: "E9427775-F",
        url: "https://www.codecademy.com/profiles/css3429161901/certificates/ffd0f42cce1a44e9a0108b365047a0a6",
        description:
          "Comprehensive training covering Web Development Foundations, Building Interactive Websites, Front-End Development, Back-End Development, and Full-Stack Development. Gained practical experience in modern web technologies and development practices.",
      },
    ],
  },
]

/** Providers with their certifications sorted newest first. */
export const getCertificationProviders = () =>
  certificationProviders.map((provider) => ({
    ...provider,
    certifications: [...provider.certifications].sort((a, b) => b.issued.localeCompare(a.issued)),
  }))
