// Date helpers shared by the work experience cards and pages. Dates are "YYYY-MM".

const formatMonth = (ym: string) =>
  new Date(ym + "-01").toLocaleDateString("en-US", { month: "short", year: "numeric" })

/** "Sep 2026 - Present" */
export const formatDateRange = (start: string, end: string | null) =>
  `${formatMonth(start)} - ${end ? formatMonth(end) : "Present"}`

/** "9 months", "1 year, 2 months", or "Current" for an ongoing role. */
export const calculateDuration = (start: string, end: string | null): string => {
  if (!end) return "Current"

  const [startYear, startMonth] = start.split("-").map(Number)
  const [endYear, endMonth] = end.split("-").map(Number)

  const totalMonths = (endYear - startYear) * 12 + (endMonth - startMonth) + 1

  if (totalMonths <= 0) return "Less than a month"

  const years = Math.floor(totalMonths / 12)
  const months = totalMonths % 12

  if (years === 0) {
    return months === 1 ? "1 month" : `${months} months`
  }

  const yearPart = years === 1 ? "1 year" : `${years} years`
  if (months === 0) return yearPart
  const monthPart = months === 1 ? "1 month" : `${months} months`
  return `${yearPart}, ${monthPart}`
}
