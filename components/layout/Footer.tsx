"use client"

import { motion } from "framer-motion"
import { inter } from "@/lib/fonts"
import { COMPANY_NAME, CURRENT_YEAR } from "@/lib/constants"

export const Footer = () => {
  return (
    <motion.footer
      className="mt-16 text-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1, duration: 0.5 }}
    >
      <div className={`text-gray-300 text-sm ${inter.className}`}>
        {COMPANY_NAME} © {CURRENT_YEAR} Todos os direitos reservados.
      </div>
    </motion.footer>
  )
} 