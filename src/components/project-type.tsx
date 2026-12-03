import { IconSchool, IconUser } from "@tabler/icons-react"
import type { ProjectType } from "@/data/projects"

const icons = {
  "Personal project": IconUser,
  "University team project": IconSchool,
} satisfies Record<ProjectType, typeof IconUser>

export function ProjectTypeLabel({ type }: { type: ProjectType }) {
  const Icon = icons[type]

  return (
    <span className='inline-flex items-center gap-1.5'>
      <Icon aria-hidden='true' className='shrink-0' size={16} stroke={1.7} />
      {type}
    </span>
  )
}
