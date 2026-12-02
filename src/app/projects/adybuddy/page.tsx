import type { Metadata } from "next"
import { ProjectCaseStudy } from "@/components/project-case-study"
import { projectCaseStudies } from "@/data/project-case-studies"
import { getProjectBySlug } from "@/data/projects"

export const metadata: Metadata = {
  title: "AdyBuddy | Darwin Becker",
  description:
    "A semester-long university team project exploring shared healthy habits through a mobile app prototype.",
}

export default function AdyBuddyPage() {
  return (
    <ProjectCaseStudy
      project={getProjectBySlug("adybuddy")}
      caseStudy={projectCaseStudies.adybuddy}
    />
  )
}
