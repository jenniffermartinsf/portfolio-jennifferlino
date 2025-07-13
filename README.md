# 🚀 Portfolio Jenniffer Lino

Novo portfólio pessoal desenvolvido com Next.js 15, TypeScript e Tailwind CSS, apresentando projetos de forma moderna, minimalista e interativa.

## 📋 Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Arquitetura do Projeto](#arquitetura-do-projeto)
- [Estrutura de Diretórios](#estrutura-de-diretórios)
- [Instalação e Configuração](#instalação-e-configuração)
- [Scripts Disponíveis](#scripts-disponíveis)
- [Componentes](#componentes)
- [Dados e Configurações](#dados-e-configurações)
- [Animações](#animações)
- [Deploy](#deploy)
- [Contribuição](#contribuição)
- [Licença](#licença)

## 🎯 Sobre o Projeto

Este portfólio foi desenvolvido para apresentar de forma profissional os meus projetos e habilidades. O projeto utiliza tecnologias modernas e segue boas práticas de desenvolvimento, oferecendo uma experiência visual atrativa e responsiva.

### ✨ Características

- **Design Responsivo**: Adaptável a todos os dispositivos
- **Animações Suaves**: Utilizando Framer Motion
- **Performance Otimizada**: Next.js 15 com otimizações automáticas
- **Acessibilidade**: Seguindo padrões WCAG
- **SEO Otimizado**: Meta tags e estrutura semântica
- **Background Interativo**: Canvas-based particle animation

## 🛠️ Tecnologias Utilizadas

### Frontend
- **[Next.js 15](https://nextjs.org/)** - Framework React com App Router
- **[TypeScript](https://www.typescriptlang.org/)** - Tipagem estática
- **[Tailwind CSS](https://tailwindcss.com/)** - Framework CSS utilitário
- **[Framer Motion](https://www.framer.com/motion/)** - Biblioteca de animações
- **[Lucide React](https://lucide.dev/)** - Ícones modernos

### UI Components
- **[shadcn/ui](https://ui.shadcn.com/)** - Componentes reutilizáveis
- **[Radix UI](https://www.radix-ui.com/)** - Primitivos acessíveis

### Fontes
- **[Google Fonts](https://fonts.google.com/)** - Inter e Poppins

### Desenvolvimento
- **[ESLint](https://eslint.org/)** - Linting de código
- **[Prettier](https://prettier.io/)** - Formatação de código
- **[pnpm](https://pnpm.io/)** - Gerenciador de pacotes

## 🏗️ Arquitetura do Projeto

O projeto segue uma **arquitetura híbrida** que combina:

### Component-Based Architecture
- Componentes modulares e reutilizáveis
- Separação clara de responsabilidades
- Hierarquia bem definida

### Feature-Based Organization
```
components/
├── backgrounds/     # Feature: Backgrounds
├── profile/         # Feature: Profile
├── projects/        # Feature: Projects  
└── layout/          # Feature: Layout
```

### Layered Architecture
```
lib/                # Data & Business Logic Layer
├── data/           # Data access
├── animations/     # Business logic
├── fonts.ts        # Configuration
└── constants.ts    # Constants

components/         # Presentation Layer
└── [features]/     # UI Components

app/                # Routing Layer
└── page.tsx        # Page composition
```

## 📁 Estrutura de Diretórios

```
portfolio-jennifferlino/
├── app/                    # Next.js App Router
│   ├── globals.css        # Estilos globais
│   ├── layout.tsx         # Layout principal
│   └── page.tsx           # Página inicial
├── components/            # Componentes React
│   ├── ui/               # Componentes base (shadcn/ui)
│   │   ├── avatar.tsx
│   │   ├── button.tsx
│   │   └── card.tsx
│   ├── backgrounds/      # Componentes de background
│   │   └── ParticleBackground.tsx
│   ├── profile/          # Componentes de perfil
│   │   └── ProfileCard.tsx
│   ├── projects/         # Componentes de projetos
│   │   ├── ProjectCard.tsx
│   │   └── ProjectsGrid.tsx
│   └── layout/           # Componentes de layout
│       └── Footer.tsx
├── lib/                  # Utilitários e configurações
│   ├── data/            # Dados da aplicação
│   │   ├── social-links.ts
│   │   └── projects.ts
│   ├── animations/      # Variantes de animação
│   │   └── variants.ts
│   ├── fonts.ts         # Configuração de fontes
│   ├── constants.ts     # Constantes da aplicação
│   └── utils.ts         # Funções utilitárias
├── hooks/               # Custom hooks
│   └── use-mobile.tsx
├── public/              # Arquivos estáticos
│   ├── favicon.ico
│   └── profile.jpg
├── styles/              # Estilos adicionais
│   └── globals.css
├── .gitignore
├── components.json      # Configuração shadcn/ui
├── next.config.mjs      # Configuração Next.js
├── package.json
├── postcss.config.mjs   # Configuração PostCSS
├── tailwind.config.ts   # Configuração Tailwind
└── tsconfig.json        # Configuração TypeScript
```

## 🚀 Instalação e Configuração

### Pré-requisitos

- Node.js 18+ 
- pnpm (recomendado) ou npm

### Passos para Instalação

1. **Clone o repositório**
```bash
git clone https://github.com/eujennifferlino/portfolio-jennifferlino.git
cd portfolio-jennifferlino
```

2. **Instale as dependências**
```bash
pnpm install
# ou
npm install
```

3. **Configure as variáveis de ambiente**
```bash
cp .env.example .env.local
```

4. **Execute o projeto em desenvolvimento**
```bash
pnpm dev
# ou
npm run dev
```

5. **Acesse o projeto**
```
http://localhost:3000
```

## 📜 Scripts Disponíveis

```json
{
  "dev": "next dev",           # Servidor de desenvolvimento
  "build": "next build",       # Build de produção
  "start": "next start",       # Servidor de produção
  "lint": "next lint",         # Verificação de linting
  "type-check": "tsc --noEmit" # Verificação de tipos TypeScript
}
```

## 🧩 Componentes

### ProfileCard
Componente responsável pela exibição do perfil profissional.

**Localização**: `components/profile/ProfileCard.tsx`

**Funcionalidades**:
- Avatar com animação de gradiente
- Informações pessoais
- Links para redes sociais
- Botão de contato

**Props**: Nenhuma (dados vindos de `lib/data/social-links.ts`)

### ProjectCard
Componente para exibição individual de projetos.

**Localização**: `components/projects/ProjectCard.tsx`

**Props**:
```typescript
interface ProjectCardProps {
  project: Project
}
```

**Funcionalidades**:
- Ícone do projeto
- Título e descrição
- Tecnologias utilizadas
- Link externo

### ProjectsGrid
Grid responsivo para exibição de todos os projetos.

**Localização**: `components/projects/ProjectsGrid.tsx`

**Funcionalidades**:
- Layout responsivo (2 colunas em desktop)
- Animações de entrada
- Integração com Framer Motion

### ParticleBackground
Background animado usando Canvas API.

**Localização**: `components/backgrounds/ParticleBackground.tsx`

**Funcionalidades**:
- Partículas animadas
- Conexões entre partículas próximas
- Responsivo ao redimensionamento
- Performance otimizada

## 📊 Dados e Configurações

### Social Links
**Arquivo**: `lib/data/social-links.ts`

```typescript
interface SocialLink {
  name: string
  url: string
  icon: React.ComponentType<{ size?: number }>
  color: string
}
```

### Projects
**Arquivo**: `lib/data/projects.ts`

```typescript
interface Project {
  title: string
  description: string
  icon: React.ComponentType<{ size?: number }>
  color: string
  tech: string[]
  url: string
}
```

### Constants
**Arquivo**: `lib/constants.ts`

```typescript
export const CONTACT_EMAIL = "jennifferdeveloper@gmail.com"
export const COMPANY_NAME = "LINO TECNOLOGIA DA INFORMAÇÃO"
export const CURRENT_YEAR = "2025"
```

## 🎬 Animações

### Framer Motion Variants
**Arquivo**: `lib/animations/variants.ts`

```typescript
export const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
}

export const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5 }
  }
}
```

### Animações Implementadas
- **Entrada de componentes**: Fade in com stagger
- **Hover effects**: Scale e shadow transitions
- **Particle animation**: Canvas-based background
- **Avatar rotation**: Gradiente animado

## 🚀 Deploy

**Acesse o site:** [Demonstração](https://portfolio-jennifferlino.vercel.app/)

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👤 Autor

**Jenniffer Lino**
- GitHub: [@eujennifferlino](https://github.com/eujennifferlino)
- LinkedIn: [jennifferlinof](https://www.linkedin.com/in/jennifferlinof/)
- YouTube: [@linocanalofc](https://www.youtube.com/@linocanalofc)
- Instagram: [@jennifferlmd](https://www.instagram.com/jennifferlmd)

---

⭐ Se este projeto te ajudou, considere dar uma estrela no repositório! 
