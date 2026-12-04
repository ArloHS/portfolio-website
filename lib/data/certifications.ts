// Single source of truth for professional certifications.
//
// Certifications are grouped by provider, so each provider gets one card on the
// site no matter how many certifications it has. To add a certification from an
// existing provider, add a line to that provider's `certifications`. To add a new
// provider, add a new entry with its logo in public/images/.
// Dates are "YYYY-MM-DD"; leave out `expires` if the certification does not expire.

export type Certification = {
  name: string
  issued: string
  expires?: string
  credentialId?: string
  /** Public verification page. */
  url?: string
}

export type CertificationProvider = {
  id: string
  name: string
  /** Who issues the certificates, if different from the provider name. */
  issuer?: string
  logo: string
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
]

/** Providers with their certifications sorted newest first. */
export const getCertificationProviders = () =>
  certificationProviders.map((provider) => ({
    ...provider,
    certifications: [...provider.certifications].sort((a, b) => b.issued.localeCompare(a.issued)),
  }))
