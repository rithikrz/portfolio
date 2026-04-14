import { lazy, Suspense } from 'react'
import { Helmet } from 'react-helmet-async'
import { Skeleton } from '../components/ui/Skeleton'

const HeroSection = lazy(() => import('../components/sections/HeroSection'))
const AboutSection = lazy(() => import('../components/sections/AboutSection'))
const SkillsSection = lazy(() => import('../components/sections/SkillsSection'))
const ProjectsSection = lazy(() => import('../components/sections/ProjectsSection'))
const ExperienceSection = lazy(() => import('../components/sections/ExperienceSection'))
const ContactSection = lazy(() => import('../components/sections/ContactSection'))

function BlockSkeleton() {
  return (
    <div className="mx-auto max-w-6xl space-y-4 px-4 py-16 sm:px-6">
      <Skeleton className="h-8 w-48" />
      <Skeleton className="h-32 w-full rounded-3xl" />
    </div>
  )
}

export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>Rithik Ranjan | Software Developer</title>
        <meta
          name="description"
          content="Portfolio of a Frontend Developer specializing in React, TypeScript, performance, and polished product UI."
        />
        <meta property="og:title" content="Rithik Ranjan | Frontend Developer" />
        <meta
          property="og:description"
          content="Modern portfolio — skills and projects powered by a lightweight Express API."
        />
        <meta property="og:type" content="website" />
      </Helmet>

      <Suspense fallback={<BlockSkeleton />}>
        <HeroSection />
      </Suspense>
      <Suspense fallback={<BlockSkeleton />}>
        <AboutSection />
      </Suspense>
      <Suspense fallback={<BlockSkeleton />}>
        <SkillsSection />
      </Suspense>
      <Suspense fallback={<BlockSkeleton />}>
        <ProjectsSection />
      </Suspense>
      <Suspense fallback={<BlockSkeleton />}>
        <ExperienceSection />
      </Suspense>
      <Suspense fallback={<BlockSkeleton />}>
        <ContactSection />
      </Suspense>
    </>
  )
}
