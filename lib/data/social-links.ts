import {
  Youtube,
  Linkedin,
  Github,
  Instagram,
} from "lucide-react"

export interface SocialLink {
  name: string
  url: string
  icon: React.ComponentType<{ size?: number }>
  color: string
}

export const socialLinks: SocialLink[] = [
  {
    name: "YouTube",
    url: "https://www.youtube.com/@linocanalofc",
    icon: Youtube,
    color: "hover:text-red-500",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/jennifferlinof/",
    icon: Linkedin,
    color: "hover:text-blue-600",
  },
  {
    name: "GitHub",
    url: "https://github.com/eujennifferlino",
    icon: Github,
    color: "hover:text-gray-900 dark:hover:text-white",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/jennifferlmd",
    icon: Instagram,
    color: "hover:text-pink-500",
  },
] 