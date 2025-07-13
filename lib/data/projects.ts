import {
  CircleDollarSign,
  Plane,
  Scissors,
  Cookie,
  SandwichIcon as Hamburger,
  Utensils,
} from "lucide-react"

export interface Project {
  title: string
  description: string
  icon: React.ComponentType<{ size?: number }>
  color: string
  tech: string[]
  url: string
  iconBg: string // cor de fundo do ícone
}

export const projects: Project[] = [
  {
    title: "Travel Planner",
    description: "Aplicação para planejamento de viagens com itinerários personalizados e gestão de atividades.",
    icon: Plane,
    color: "bg-blue-500",
    tech: ["React", "TypeScript", "Next.js"],
    url: "https://github.com/eujennifferlino/travel-planner",
    iconBg: "bg-violet-600",
  },
  {
    title: "Formosus Barber",
    description: "Sistema de agendamento para barbearias com gestão de clientes e horários.",
    icon: Scissors,
    color: "bg-amber-500",
    tech: ["React Native", "TypeScript", "Expo"],
    url: "https://github.com/eujennifferlino/formosus-barber",
    iconBg: "bg-blue-600",
  },
  {
    title: "CookApp",
    description: "Aplicativo de receitas culinárias com busca por ingredientes e favoritos.",
    icon: Cookie,
    color: "bg-orange-500",
    tech: ["React Native", "JavaScript", "API"],
    url: "https://github.com/eujennifferlino/CookApp",
    iconBg: "bg-yellow-400",
  },
  {
    title: "Expert Delivery",
    description: "App de delivery desenvolvido com carrinho e pedidos via whatsapp.",
    icon: Hamburger,
    color: "bg-green-500",
    tech: ["React Native", "TypeScript", "Zustand"],
    url: "https://github.com/eujennifferlino/nlw-expert-delivery",
    iconBg: "bg-red-500",
  },
  {
    title: "MoneyMaster",
    description: "Aplicação de controle financeiro pessoal com categorização de gastos.",
    icon: CircleDollarSign,
    color: "bg-emerald-500",
    tech: ["React", "TypeScript", "Chart.js"],
    url: "https://github.com/eujennifferlino/moneymaster",
    iconBg: "bg-green-600",
  },
  {
    title: "TastyBites",
    description: "Plataforma de food delivery com interface moderna e sistema de pedidos.",
    icon: Utensils,
    color: "bg-red-500",
    tech: ["Next.js", "TypeScript", "Tailwind"],
    url: "https://github.com/eujennifferlino/TastyBites",
    iconBg: "bg-orange-500",
  },
] 