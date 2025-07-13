"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { ExternalLink } from "lucide-react"
import { Project } from "@/lib/data/projects"
import { inter, poppins } from "@/lib/fonts"

interface ProjectCardProps {
  project: Project
}

const iconBgMap: Record<string, string> = {
  "Travel Planner": "bg-violet-600",
  "Formosus Barber": "bg-blue-600",
  "CookApp": "bg-yellow-400",
  "Expert Delivery": "bg-red-500",
  "MoneyMaster": "bg-green-600",
  "TastyBites": "bg-orange-500",
}

export const ProjectCard = ({ project }: ProjectCardProps) => {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
    >
      <Link href={project.url} target="_blank" rel="noopener noreferrer">
        <Card className="p-6 h-full bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group">
          <CardContent className="p-0">
            <div className="flex items-start gap-4">
              <div
                className={`p-3 rounded-xl ${iconBgMap[project.title] || "bg-gray-300"} flex items-center justify-center`}
              >
                <span className="text-white">
                  <project.icon size={24} />
                </span>
              </div>

              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h3 className={`font-bold text-gray-900 text-lg ${poppins.className}`}>
                    {project.title}
                  </h3>
                  <ExternalLink
                    size={16}
                    className="text-gray-400 group-hover:text-gray-600 transition-colors duration-300"
                  />
                </div>

                <p className={`text-gray-600 text-sm mb-4 leading-relaxed ${inter.className}`}>
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-md font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>
    </motion.div>
  )
} 