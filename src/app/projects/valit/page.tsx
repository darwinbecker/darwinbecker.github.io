import type { Metadata } from "next"
import { ProjectCaseStudy } from "@/components/project-case-study"
import { projectCaseStudies } from "@/data/project-case-studies"
import { getProjectBySlug } from "@/data/projects"

export const metadata: Metadata = {
  title: "Valit | Darwin Becker",
  description:
    "A semester-long university team project prototyping real-time student feedback and course evaluations.",
}

export default function ValitPage() {
  return (
    <ProjectCaseStudy
      project={getProjectBySlug("valit")}
      caseStudy={projectCaseStudies.valit}
    />
  )
}
