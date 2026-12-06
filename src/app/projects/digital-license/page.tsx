import type { Metadata } from "next"
import { ProjectCaseStudy } from "@/components/project-case-study"
import { projectCaseStudies } from "@/data/project-case-studies"
import { getProjectBySlug } from "@/data/projects"

export const metadata: Metadata = {
  title: "Digital License | Darwin Becker",
  description:
    "A university project with BearingPoint exploring a mobile digital license and verification concept.",
}

export default function DigitalLicensePage() {
  return (
    <ProjectCaseStudy
      project={getProjectBySlug("digital-license")}
      caseStudy={projectCaseStudies["digital-license"]}
    />
  )
}
