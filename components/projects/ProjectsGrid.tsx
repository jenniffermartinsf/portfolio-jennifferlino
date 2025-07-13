"use client"

import { motion } from "framer-motion"
import { projects } from "@/lib/data/projects"
import { containerVariants, itemVariants } from "@/lib/animations/variants"
import { ProjectCard } from "./ProjectCard"

export const ProjectsGrid = () => {
  return (
    <motion.div 
      className="lg:col-span-8" 
      variants={containerVariants} 
      initial="hidden" 
      animate="visible"
    >
      <div className="grid md:grid-cols-2 gap-6 items-stretch">
        {projects.map((project) => (
          <motion.div key={project.title} variants={itemVariants} className="h-full">
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
} 