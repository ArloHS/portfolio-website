// Single source of truth for work experience.
//
// To add a job: add an entry to `workExperiences` (newest first is not required:
// pages sort by start date). It appears on the Home, About and Work pages and gets
// its own page at /work/<id>. To list projects under a job, give those projects
// `work: { employer: "<id>", ... }` in lib/data/projects.ts.
// Dates are "YYYY-MM"; use `endDate: null` for a current role.

export type WorkExperience = {
  id: string
  company: string
  logo: string
  role: string
  startDate: string
  endDate: string | null
  location: string
  /** About the company. The first two sentences are used on the Home and Work page cards. */
  companyDescription: string
  /** About your role. The first two sentences are used on the About page card. */
  jobDescription: string
  /** Shown on the Work page cards, and as the toolkit on the job page unless `detail.toolkit` is set. */
  technologies: string[]
  /** Content of the job page (/work/<id>). */
  detail: {
    toolkit?: string[]
    /** "About <company>" paragraphs. */
    about: string[]
    /** "My Role" paragraphs. */
    role: string[]
    /** Highlighted card with a small heading line, a title, a badge and a paragraph. */
    spotlight?: { eyebrow: string; heading: string; badge: string; body: string }
    /** Up to two bullet-list cards shown side by side, each with an optional footnote. */
    lists?: { heading: string; items: string[]; note?: string }[]
    /** Numbered cards (01, 02, 03 ...). */
    steps?: { heading: string; items: string[] }
    /** Shown under "Main projects at ..." when no projects are linked to this job. */
    noProjectsMessage?: string
  }
}

export const workExperiences: WorkExperience[] = [
  {
    id: "artefact",
    company: "Artefact (prev AdvanceGuidance)",
    logo: "/images/artefact.jpg",
    role: "Senior Machine Learning Engineer",
    startDate: "2026-09",
    endDate: null,
    location: "South Africa",
    companyDescription: "Artefact is a global data and AI consulting firm. Following its acquisition of Cape Town-based AdvanceGuidance, Artefact South Africa helps organisations turn data and artificial intelligence into scalable business solutions.",
    technologies: [
      "Python",
      "SQL",
      "MLOps",
      "Machine Learning",
      "Generative AI",
      "Kubernetes",
      "CI/CD",
      "Azure Databricks",
      "Docker",
      "Model Deployment",
      "Model Monitoring"
    ],
    jobDescription: "As a Senior Machine Learning Engineer, I build production-grade machine learning systems with strong software engineering foundations, including reliable data pipelines, model deployment, MLOps, CI/CD, monitoring, and observability.",
    detail: {
      about: [
        "Artefact is a global data and AI consulting firm. Following its acquisition of Cape Town-based AdvanceGuidance, Artefact South Africa helps organisations turn data and artificial intelligence into scalable business solutions.",
        "The South African practice combines local delivery experience — built up through AdvanceGuidance in Cape Town — with the international depth of the wider Artefact group. The work spans strategy, data science, ML engineering, and MLOps, focused on building AI systems designed to keep running in production."
      ],
      role: [
        "As a Senior Machine Learning Engineer, I build production-grade machine learning systems with strong software engineering foundations, including reliable data pipelines, model deployment, MLOps, CI/CD, monitoring, and observability.",
        "The role sits deliberately close to the engineering foundations — pipelines, deployment, observability, CI/CD — because that's what determines whether ML actually ships and keeps working in production. Hands-on engineering with the discipline of building systems designed to be operated and evolved over time."
      ],
      spotlight: {
        eyebrow: "Senior ML Engineer · MLOps · Production ML Systems",
        heading: "Engineering machine learning systems, from prototype to production",
        badge: "South Africa",
        body: "At Artefact, my work sits at the intersection of machine learning engineering, MLOps, and applied AI. I focus on the engineering foundations that let ML actually ship — reliable data pipelines, controlled deployment, and the monitoring and CI/CD that keep systems working in production."
      },
      lists: [
        {
          heading: "Role focus",
          items: [
            "Building production-grade machine learning systems with strong software engineering foundations.",
            "Designing data pipelines and feature workflows that hold up under real production conditions.",
            "Deploying, versioning, and monitoring models — from classical ML through to generative AI.",
            "Setting up CI/CD, MLOps tooling, and observability so ML systems keep running and evolving in production.",
            "Working end-to-end across the ML lifecycle, from prototype through to live production."
          ]
        },
        {
          heading: "What I bring from prior work",
          items: [
            "End-to-end production ML delivery, built across five country portfolios and multiple credit-risk products at Unifi Africa.",
            "Feature store design and refactoring — standardised naming conventions, cross-model reuse, and a full GCP-native rebuild.",
            "MLOps foundations — a versioned scoring engine contract with pytest coverage and reproducible local-to-production workflows.",
            "Model governance and stakeholder communication — Credit Committee presentations, technical review sessions, and translating model outputs into business decisions.",
            "Multi-cloud fluency — GCP-native from Unifi, now extending into the Azure Databricks stack at Artefact."
          ],
          note: "Full context on the Unifi work — behavioural scorecards, collections prioritisation, and the feature store rebuild — lives on the Unifi Africa role page."
        }
      ],
      steps: {
        heading: "Getting started",
        items: [
          "Recently joined the Artefact South Africa ML practice, coming across from the AdvanceGuidance acquisition.",
          "Ramping up on the Azure Databricks stack and internal delivery frameworks.",
          "Focused on the production ML engineering craft — pipelines, deployment, monitoring, and MLOps tooling."
        ]
      },
      noProjectsMessage: "Just getting started at Artefact — new project pages will land here as work progresses and concludes. In the meantime, the Unifi Africa role page has detailed write-ups from earlier work."
    }
  },
  {
    id: "unifi-africa",
    company: "Unifi Africa",
    logo: "/images/unifi.png",
    role: "Data Scientist",
    startDate: "2026-01",
    endDate: "2026-09",
    location: "South Africa",
    companyDescription: "Unifi is a technology-led lending business that provides accessible personal credit across African markets. Its operating model combines digital products, local country teams, credit governance, and data-driven decision-making to manage portfolios responsibly at scale. Working across five country portfolios meant that the analytical work had to be both technically robust and operationally useful: models needed to perform in production, risk decisions needed clear governance, and insights needed to make sense in each local market.",
    technologies: [
      "Python",
      "SQL",
      "Machine Learning",
      "Predictive Modeling",
      "XGBoost",
      "Scikit-learn"
    ],
    jobDescription: "I apply machine learning and statistical modeling to improve collections, credit risk, and customer outcomes.",
    detail: {
      toolkit: [
        "Python",
        "SQL",
        "LightGBM",
        "BigQuery",
        "Dataform",
        "GCP",
        "Data Studio",
        "Bitbucket",
        "Feature Engineering",
        "Credit Risk Modelling",
        "Model Monitoring"
      ],
      about: [
        "Unifi is a technology-led lending business that provides accessible personal credit across African markets. Its operating model combines digital products, local country teams, credit governance, and data-driven decision-making to manage portfolios responsibly at scale.",
        "Working across five country portfolios meant that the analytical work had to be both technically robust and operationally useful: models needed to perform in production, risk decisions needed clear governance, and insights needed to make sense in each local market."
      ],
      role: [
        "As a Data Scientist and Full Stack Data Specialist in Credit Risk, I worked across the full lifecycle of analytical products: understanding business questions, engineering features, developing models, productionising scoring pipelines, monitoring outputs, and communicating decisions to stakeholders.",
        "My role combined hands-on modelling with data engineering and decision support. I built behavioural scorecards and collections prioritisation models, refactored the GCP feature store, maintained version-controlled model pipelines, and helped turn model outputs into practical limits and country-level actions."
      ],
      spotlight: {
        eyebrow: "Credit Risk · Data Science · Full Stack Data Specialist",
        heading: "Turning portfolio data into credit decisions",
        badge: "South Africa · 5 country portfolios",
        body: "At Unifi, my work sits at the intersection of credit risk, machine learning, data engineering, and production systems. I take models from exploration through governance and deployment, then stay close to the country teams using their outputs."
      },
      lists: [
        {
          heading: "What I delivered",
          items: [
            "Developed and productionised end-to-end credit risk scorecards, including behavioural scoring models that determine client risk categories and scores.",
            "Developed and deployed collections prioritisation models across all five country portfolios, helping country teams focus calling activity on customers with the highest expected payment likelihood.",
            "Architected and refactored the organisation's GCP feature store, improving naming standards, feature reuse, and consistency across country portfolios.",
            "Established a centralised model repository with version-controlled pipelines integrated into the production scoring engine.",
            "Contributed to the development and productionisation of post-scorecard limit proposals, connecting model outputs to practical credit decisions."
          ]
        },
        {
          heading: "Leadership & governance",
          items: [
            "Chair of the Tanzania Credit Committee, contributing to credit policy, risk decisions, and limit governance.",
            "Chair of the Tanzania Employer Risk Committee, supporting employer-level risk assessment and lending decisions."
          ],
          note: "I presented scorecards and limit proposals to Credit Committees, supporting business sign-off and informed risk decisions."
        }
      ],
      steps: {
        heading: "Country-facing data practice",
        items: [
          "Delivered Monday-morning data insights to the Zambia team, translating portfolio performance and risk signals into clear actions for the week ahead.",
          "Managed incoming data and credit-risk queries from country teams, investigating issues and providing timely, evidence-based answers.",
          "Worked across country portfolios to align analytical outputs with local operational context and business requirements."
        ]
      }
    }
  }
]

/** Jobs sorted by start date, newest first. */
export const getSortedWorkExperiences = () =>
  [...workExperiences].sort((a, b) => b.startDate.localeCompare(a.startDate))

export const getWorkById = (id: string) => workExperiences.find((work) => work.id === id)
