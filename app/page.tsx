"use client"

import { ParticleBackground } from "@/components/backgrounds/ParticleBackground"
import { ProfileCard } from "@/components/profile/ProfileCard"
import { ProjectsGrid } from "@/components/projects/ProjectsGrid"
import { Footer } from "@/components/layout/Footer"

export default function Portfolio() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <ParticleBackground />
      <div className="flex-1 p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-8">
            <ProfileCard />
            <ProjectsGrid />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  )
}
