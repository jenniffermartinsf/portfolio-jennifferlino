"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar"
import { Download } from "lucide-react"
import { socialLinks } from "@/lib/data/social-links"
import { containerVariants, itemVariants } from "@/lib/animations/variants"
import { inter, poppins } from "@/lib/fonts"
import { CONTACT_EMAIL } from "@/lib/constants"

export const ProfileCard = () => {
  const handleDownloadCV = () => {
    const link = document.createElement('a')
    link.href = '/JENNIFFER-FERREIRA_FS.pdf'
    link.download = 'JENNIFFER-FERREIRA_FS.pdf'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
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

          <h1 className={`text-3xl font-bold text-gray-900 mb-2 ${poppins.className}`}>
            Jenniffer Lino
          </h1>

          <p className={`text-gray-600 mb-6 text-lg ${poppins.className}`}>
            Desenvolvedora Full Stack
          </p>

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
          {socialLinks.map((social) => (
            <motion.div key={social.name} variants={itemVariants}>
              <Link
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`p-3 rounded-full text-gray-600 transition-all duration-300 hover:scale-110 ${social.color}`}
                aria-label={social.name}
              >
                <social.icon size={24} />
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Action Buttons */}
        <motion.div 
          className="space-y-4"
          variants={containerVariants} 
          initial="hidden" 
          animate="visible"
        >
          {/* Download CV Button */}
          <motion.div variants={itemVariants}>
            <Button 
              onClick={handleDownloadCV}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              <Download size={20} />
              Download CV
            </Button>
          </motion.div>

          {/* Contact Button */}
          <motion.div variants={itemVariants}>
            <Link href={`mailto:${CONTACT_EMAIL}`}>
              <Button className="w-full bg-gray-900 hover:bg-gray-800 text-white py-3 rounded-xl font-medium transition-all duration-300 hover:scale-105 hover:shadow-lg">
                🤝 Vamos Conversar
              </Button>
            </Link>
          </motion.div>
        </motion.div>
      </Card>
    </motion.div>
  )
} 