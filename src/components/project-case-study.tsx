import Image from "next/image"
import Link from "next/link"
import { IconArrowLeft } from "@tabler/icons-react"
import { Container } from "@/components/container"
import { ProjectTypeLabel } from "@/components/project-type"
import type {
  CaseStudyImage,
  ProjectCaseStudy as ProjectCaseStudyContent,
} from "@/data/project-case-studies"
import type { Project } from "@/data/projects"

function CaseStudyFigure({ image }: { image: CaseStudyImage }) {
  return (
    <figure className='overflow-hidden rounded-xl border border-border bg-surface'>
      <div className='flex aspect-[4/3] items-center justify-center bg-[#f7f7f7] p-3 sm:p-5'>
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          className='h-full w-full object-contain'
        />
      </div>
      <figcaption className='px-4 py-3 text-xs leading-5 text-muted'>
        {image.caption}
      </figcaption>
    </figure>
  )
}

export function ProjectCaseStudy({
  project,
  caseStudy,
}: {
  project: Project
  caseStudy: ProjectCaseStudyContent
}) {
  return (
    <main className='flex-1 pb-20 sm:pb-28'>
      <Container>
        <div className='pt-8 sm:pt-12'>
          <Link
            className='inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-foreground'
            href='/#projects'
          >
            <IconArrowLeft aria-hidden='true' size={17} stroke={1.7} />
            All projects
          </Link>
        </div>

        <header className='mt-10 grid items-start gap-8 sm:mt-14 lg:grid-cols-[minmax(0,1fr)_12rem] lg:items-center lg:gap-16'>
          <div className='max-w-4xl'>
            <p className='mb-4 text-xs font-semibold tracking-[0.14em] text-accent uppercase'>
              {project.projectType ? (
                <ProjectTypeLabel type={project.projectType} />
              ) : null}
              {project.projectType && project.period ? (
                <span className='px-1 text-border'> / </span>
              ) : null}
              {project.period}
            </p>
            <h1 className='text-display font-semibold tracking-[-0.055em] text-balance'>
              {project.title}
            </h1>
            <p className='mt-5 max-w-3xl text-lg leading-8 text-muted sm:text-xl sm:leading-9'>
              {project.summary}
            </p>
            <ul
              aria-label={`${project.title} technologies`}
              className='mt-6 flex flex-wrap gap-2'
            >
              {project.technologies.map((technology) => (
                <li
                  className='rounded-full border border-border bg-surface px-3 py-1 text-xs text-muted'
                  key={technology}
                >
                  {technology}
                </li>
              ))}
            </ul>
          </div>

          <div className='flex size-28 items-center justify-center rounded-3xl border border-border bg-surface p-5 sm:size-36 lg:justify-self-end'>
            <Image
              src={project.logo}
              alt={project.logoAlt}
              width={project.logoWidth}
              height={project.logoHeight}
              className='bg-white rounded-3xl h-full w-full object-contain'
            />
          </div>
        </header>

        <figure className='mt-10 overflow-hidden rounded-2xl border border-border bg-surface p-2 sm:mt-14 sm:p-3'>
          <Image
            src={caseStudy.heroImage.src}
            alt={caseStudy.heroImage.alt}
            width={caseStudy.heroImage.width}
            height={caseStudy.heroImage.height}
            className='max-h-[36rem] w-full rounded-xl object-contain'
          />
          <figcaption className='px-3 py-3 text-xs leading-5 text-muted sm:px-4'>
            {caseStudy.heroImage.caption}
          </figcaption>
        </figure>

        <dl className={`mt-8 grid gap-5 border-y border-border py-6 sm:gap-8 ${project.period ? "sm:grid-cols-3" : "sm:grid-cols-2"}`}>
          {project.period ? (
            <div>
              <dt className='text-xs font-semibold tracking-[0.12em] text-accent uppercase'>
                Semester
              </dt>
              <dd className='mt-2 text-sm leading-6 text-muted'>
                {project.period}
              </dd>
            </div>
          ) : null}
          <div>
            <dt className='text-xs font-semibold tracking-[0.12em] text-accent uppercase'>
              Team
            </dt>
            <dd className='mt-2 text-sm leading-6 text-muted'>
              {caseStudy.team}
            </dd>
          </div>
          <div>
            <dt className='text-xs font-semibold tracking-[0.12em] text-accent uppercase'>
              My contribution
            </dt>
            <dd className='mt-2 text-sm leading-6 text-muted'>
              {caseStudy.contribution}
            </dd>
          </div>
        </dl>

        <div className='mt-12 space-y-16 sm:mt-16 sm:space-y-20'>
          {caseStudy.sections.map((section, index) => (
            <section
              aria-labelledby={`${project.slug}-section-${index}`}
              className='scroll-mt-24'
              key={section.title}
            >
              <div className='max-w-3xl'>
                <p className='mb-3 text-xs font-semibold tracking-[0.14em] text-accent uppercase'>
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h2
                  className='text-2xl font-semibold tracking-tight sm:text-3xl'
                  id={`${project.slug}-section-${index}`}
                >
                  {section.title}
                </h2>
                {section.paragraphs?.map((paragraph) => (
                  <p
                    className='mt-4 text-sm leading-7 text-muted sm:text-base sm:leading-8'
                    key={paragraph}
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets ? (
                  <ul className='mt-5 space-y-3'>
                    {section.bullets.map((bullet) => (
                      <li
                        className='flex gap-3 text-sm leading-7 text-muted sm:text-base sm:leading-8'
                        key={bullet}
                      >
                        <span
                          aria-hidden='true'
                          className='mt-3 h-1.5 w-1.5 shrink-0 rounded-full bg-accent'
                        />
                        {bullet}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>

              {section.images ? (
                <div className='mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3'>
                  {section.images.map((image) => (
                    <CaseStudyFigure image={image} key={image.src} />
                  ))}
                </div>
              ) : null}
            </section>
          ))}
        </div>

        <div className='mt-16 border-t border-border pt-7 sm:mt-20'>
          <Link
            className='inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-foreground'
            href='/#projects'
          >
            <IconArrowLeft aria-hidden='true' size={17} stroke={1.7} />
            Back to all projects
          </Link>
        </div>
      </Container>
    </main>
  )
}
