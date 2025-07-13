"use client"

import { Inter, Poppins } from "next/font/google"

const inter = Inter({ subsets: ["latin"] })
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
})

import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar" 
import {
  Youtube,
  Linkedin,
  Github,
  Instagram,
  ExternalLink,
  CircleDollarSign,
  Plane,
  Scissors,
  Cookie,
  SandwichIcon as Hamburger,
  Utensils,
} from "lucide-react"
import { useEffect, useRef } from "react"

const socialLinks = [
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

const projects = [
  {
    title: "Travel Planner",
    description: "Aplicação para planejamento de viagens com itinerários personalizados e gestão de atividades.",
    icon: Plane,
    color: "bg-blue-500",
    tech: ["React", "TypeScript", "Next.js"],
    url: "https://github.com/eujennifferlino/travel-planner",
  },
  {
    title: "Formosus Barber",
    description: "Sistema de agendamento para barbearias com gestão de clientes e horários.",
    icon: Scissors,
    color: "bg-amber-500",
    tech: ["React Native", "TypeScript", "Expo"],
    url: "https://github.com/eujennifferlino/formosus-barber",
  },
  {
    title: "CookApp",
    description: "Aplicativo de receitas culinárias com busca por ingredientes e favoritos.",
    icon: Cookie,
    color: "bg-orange-500",
    tech: ["React Native", "JavaScript", "API"],
    url: "https://github.com/eujennifferlino/CookApp",
  },
  {
    title: "Expert Delivery",
    description: "App de delivery desenvolvido com carrinho e pedidos via whatsapp.",
    icon: Hamburger,
    color: "bg-green-500",
    tech: ["React Native", "TypeScript", "Zustand"],
    url: "https://github.com/eujennifferlino/nlw-expert-delivery",
  },
  {
    title: "MoneyMaster",
    description: "Aplicação de controle financeiro pessoal com categorização de gastos.",
    icon: CircleDollarSign,
    color: "bg-emerald-500",
    tech: ["React", "TypeScript", "Chart.js"],
    url: "https://github.com/eujennifferlino/moneymaster",
  },
  {
    title: "TastyBites",
    description: "Plataforma de food delivery com interface moderna e sistema de pedidos.",
    icon: Utensils,
    color: "bg-red-500",
    tech: ["Next.js", "TypeScript", "Tailwind"],
    url: "https://github.com/eujennifferlino/TastyBites",
  },
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
    },
  },
}

interface Circle {
  left: number
  top: number
  width: number
  height: number
  x: number
  y: number
  duration: number
}
interface Square {
  left: number
  top: number
  width: number
  height: number
  x: number
  y: number
  duration: number
}
interface Line {
  left: number
  top: number
  width: number
  x: number
  y: number
  duration: number
}
interface Dot {
  left: number
  top: number
  width: number
  height: number
  x: number
  y: number
  duration: number
}

const generateCircles = (): Circle[] => Array.from({ length: 8 }).map(() => ({
  left: Math.random() * 100,
  top: Math.random() * 100,
  width: Math.random() * 60 + 40,
  height: Math.random() * 60 + 40,
  x: Math.random() * 200 - 100,
  y: Math.random() * 200 - 100,
  duration: Math.random() * 15 + 20,
}))
const generateSquares = (): Square[] => Array.from({ length: 6 }).map(() => ({
  left: Math.random() * 100,
  top: Math.random() * 100,
  width: Math.random() * 40 + 30,
  height: Math.random() * 40 + 30,
  x: Math.random() * 150 - 75,
  y: Math.random() * 150 - 75,
  duration: Math.random() * 20 + 25,
}))
const generateLines = (): Line[] => Array.from({ length: 4 }).map(() => ({
  left: Math.random() * 100,
  top: Math.random() * 100,
  width: Math.random() * 200 + 100,
  x: Math.random() * 100 - 50,
  y: Math.random() * 100 - 50,
  duration: Math.random() * 18 + 22,
}))
const generateDots = (): Dot[] => Array.from({ length: 12 }).map(() => ({
  left: Math.random() * 100,
  top: Math.random() * 100,
  width: Math.random() * 8 + 4,
  height: Math.random() * 8 + 4,
  x: Math.random() * 80 - 40,
  y: Math.random() * 80 - 40,
  duration: Math.random() * 12 + 15,
}))

// Novo componente de background tecnológico
const nodes = [
  { x: 10, y: 20 }, { x: 30, y: 40 }, { x: 70, y: 25 }, { x: 90, y: 60 },
  { x: 50, y: 80 }, { x: 20, y: 70 }, { x: 80, y: 10 }, { x: 60, y: 50 },
]
const edges = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0], [2, 7], [7, 6], [6, 0], [7, 4]
]

const TechNetworkBackground = () => {
  // Animação leve de "pulsar" nos nós
  return (
    <svg
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', opacity: 0.18 }}
    >
      {/* Linhas */}
      {edges.map(([from, to], i) => (
        <motion.line
          key={i}
          x1={nodes[from].x}
          y1={nodes[from].y}
          x2={nodes[to].x}
          y2={nodes[to].y}
          stroke="#6366f1"
          strokeWidth={0.5}
          initial={{ opacity: 0.5 }}
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 4 + i, repeat: Infinity, repeatType: 'loop', delay: i * 0.2 }}
        />
      ))}
      {/* Pontos */}
      {nodes.map((node, i) => (
        <motion.circle
          key={i}
          cx={node.x}
          cy={node.y}
          r={1.7}
          fill="#0ea5e9"
          initial={{ scale: 1, opacity: 0.7 }}
          animate={{ scale: [1, 1.3, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2.5 + i * 0.2, repeat: Infinity, repeatType: 'loop', delay: i * 0.1 }}
        />
      ))}
    </svg>
  )
}

// Background de partículas digitais animadas
const ParticleBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    let ctx = canvas.getContext("2d")
    if (!ctx) return

    let width = window.innerWidth
    let height = window.innerHeight
    canvas.width = width
    canvas.height = height

    const numParticles = Math.floor((width * height) / 3500)
    const particles = Array.from({ length: numParticles }).map(() => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: Math.random() * 1.2 + 1.2,
    }))

    function draw() {
      if (!ctx) return
      ctx.clearRect(0, 0, width, height)
      // Desenha linhas entre partículas próximas
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x
          const dy = particles[i].y - particles[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < 90) {
            ctx.save()
            ctx.globalAlpha = 0.13 * (1 - dist / 90)
            ctx.strokeStyle = "#222"
            ctx.lineWidth = 1
            ctx.beginPath()
            ctx.moveTo(particles[i].x, particles[i].y)
            ctx.lineTo(particles[j].x, particles[j].y)
            ctx.stroke()
            ctx.restore()
          }
        }
      }
      // Desenha partículas
      for (const p of particles) {
        ctx.save()
        ctx.globalAlpha = 0.5
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, 2 * Math.PI)
        ctx.fillStyle = "#444"
        ctx.shadowColor = "#000"
        ctx.shadowBlur = 6
        ctx.fill()
        ctx.restore()
      }
    }

    function animate() {
      for (const p of particles) {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > width) p.vx *= -1
        if (p.y < 0 || p.y > height) p.vy *= -1
      }
      draw()
      animationRef.current = window.requestAnimationFrame(animate)
    }

    animate()

    const handleResize = () => {
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = width
      canvas.height = height
      ctx = canvas.getContext("2d")
    }
    window.addEventListener("resize", handleResize)

    return () => {
      if (typeof animationRef.current === 'number' && !isNaN(animationRef.current)) {
        window.cancelAnimationFrame(animationRef.current)
      }
      window.removeEventListener("resize", handleResize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
      style={{ opacity: 0.18 }}
    />
  )
}

export default function Portfolio() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <ParticleBackground />
      <div className="flex-1 p-4 md:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-8">
            {/* Profile Section */}
            <motion.div
              className="lg:col-span-4"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card className="p-8 text-center bg-white/80 backdrop-blur-sm border-0 shadow-xl">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                >
                  <div className="relative w-48 h-48 mx-auto mb-6">
                    <div className="absolute inset-0 rounded-full p-[3px] bg-gradient-to-tr from-white via-gray-400 to-black animate-gradient-spin">
                      <Avatar className="w-full h-full aspect-square border-4 border-white shadow-lg">
                        <AvatarImage src="/profile.jpg" alt="Jennifferlino" className="object-cover" />
                        <AvatarFallback>JL</AvatarFallback>
                      </Avatar>
                    </div>
                  </div>

                  <h1 className={`text-3xl font-bold text-gray-900 mb-2 ${poppins.className}`}>Jenniffer Lino</h1>

                  <p className={`text-gray-600 mb-6 text-lg ${poppins.className}`}>Desenvolvedora Full Stack</p>

                  <p className={`text-gray-500 mb-8 leading-relaxed ${inter.className}`}>
                    Ideias que viram código. Experiência que vira conteúdo.
                  </p>
                </motion.div>

                {/* Social Links */}
                <motion.div
                  className="flex justify-center gap-4 mb-8"
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                >
                  {socialLinks.map((social, index) => (
                    <motion.div key={social.name} variants={itemVariants}>
                      <Link
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`p-3 rounded-full text-gray-600 transition-all duration-300 hover:scale-110 ${social.color}`}
                      >
                        <social.icon size={24} />
                      </Link>
                    </motion.div>
                  ))}
                </motion.div>

                {/* Action Button */}
                <motion.div variants={containerVariants} initial="hidden" animate="visible">
                  <motion.div variants={itemVariants}>
                    <Link href="mailto:jennifferdeveloper@gmail.com">
                      <Button className="w-full bg-gray-900 hover:bg-gray-800 text-white py-3 rounded-xl font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg">
                        🤝 Vamos Conversar
                      </Button>
                    </Link>
                  </motion.div>
                </motion.div>
              </Card>
            </motion.div>

            {/* Projects Grid */}
            <motion.div className="lg:col-span-8" variants={containerVariants} initial="hidden" animate="visible">
              <div className="grid md:grid-cols-2 gap-6">
                {projects.map((project, index) => (
                  <motion.div
                    key={project.title}
                    variants={itemVariants}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Link href={project.url} target="_blank" rel="noopener noreferrer">
                      <Card className="p-6 h-full bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer group">
                        <CardContent className="p-0">
                          <div className="flex items-start gap-4">
                            <div
                              className={`p-3 rounded-xl ${project.color} text-white group-hover:scale-110 transition-transform duration-300`}
                            >
                              <project.icon size={24} />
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
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
      <motion.footer
        className="mt-16 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
      >
        <div className={`text-gray-300 text-sm ${inter.className}`}>
          LINO TECNOLOGIA DA INFORMAÇÃO © 2025 Todos os direitos reservados.
        </div>
      </motion.footer>
    </div>
  )
}
