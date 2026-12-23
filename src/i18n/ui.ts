export type Locale = 'pt-br' | 'en';
export const LOCALES: Locale[] = ['pt-br', 'en'];

const ptBr = {
  'meta.title': 'Jenniffer Martins · Desenvolvedora Android',
  'meta.description':
    'Desenvolvedora mobile migrando para Android nativo (Kotlin, Jetpack Compose). Apps em produção com impacto medido e estudos de caso.',
  'hero.headline': 'Passei 8 anos ouvindo usuários. Agora construo o que eles usam.',
  'hero.role': 'Desenvolvedora Android',
  'hero.badge': 'v4.0 · Android nativo',
  'hero.intro':
    'Sou dev mobile há dois anos e meio, com app em produção para 25 mil estudantes. Hoje construo em Kotlin e Jetpack Compose.',
  'hero.photoAlt': 'Foto de Jenniffer Martins, de cabelo curto cacheado cor de cobre e óculos, sorrindo',
  'cta.resume': 'Currículo',
  'nav.work': 'Trabalho',
  'nav.android': 'Android',
  'nav.changelog': 'Changelog',
  'nav.principles': 'Como eu trabalho',
  'nav.contact': 'Contato',
  'section.work.lead': 'O app que eu cuido em produção, com os números de antes e depois.',
  'section.android.lead': 'Os apps que eu construo em Kotlin e Jetpack Compose.',
  'section.changelog.lead': 'Minha carreira contada como as notas de versão de um app.',
  'section.principles.lead': 'Três princípios que levo para todo projeto.',
  'section.contact.lead': 'O jeito mais rápido de falar comigo é pelo LinkedIn.',
  'changelog.added': 'Adicionado',
  'changelog.changed': 'Mudou',
  'changelog.learned': 'Aprendi',
  'changelog.current': 'Atual',
  'case.read': 'Ler o estudo de caso',
  'case.status.inProgress': 'Em desenvolvimento',
  'case.status.production': 'Em produção',
  'case.status.delivered': 'Entregue',
  'case.status.completed': 'Concluído',
  'case.team': 'Equipe',
  'case.stack': 'Stack',
  'case.links': 'Links',
  'case.media': 'Telas',
  'case.back': 'Voltar para o início',
  'case.architecture': 'Arquitetura',
  'wallpaper.label': 'Papel de parede',
  'theme.toggle': 'Alternar tema claro e escuro',
  'lang.switch': 'English',
  'footer.note': 'Feito com Astro e Material You. Código aberto no GitHub.',
  'skip.link': 'Pular para o conteúdo',
} as const;

export type UiKey = keyof typeof ptBr;

const en: Record<UiKey, string> = {
  'meta.title': 'Jenniffer Martins · Android Developer',
  'meta.description':
    'Mobile developer moving to native Android (Kotlin, Jetpack Compose). Apps in production with measured impact, and case studies.',
  'hero.headline': 'I spent 8 years listening to users. Now I build what they use.',
  'hero.role': 'Android Developer',
  'hero.badge': 'v4.0 · Native Android',
  'hero.intro':
    "I've been a mobile developer for two and a half years, with an app in production for 25,000 students. Today I build with Kotlin and Jetpack Compose.",
  'hero.photoAlt': 'Photo of Jenniffer Martins, with short curly copper hair and glasses, smiling',
  'cta.resume': 'CV (PT-BR)',
  'nav.work': 'Work',
  'nav.android': 'Android',
  'nav.changelog': 'Changelog',
  'nav.principles': 'How I work',
  'nav.contact': 'Contact',
  'section.work.lead': 'The app I look after in production, with before and after numbers.',
  'section.android.lead': 'The apps I build with Kotlin and Jetpack Compose.',
  'section.changelog.lead': 'My career told as the release notes of an app.',
  'section.principles.lead': 'Three principles I bring to every project.',
  'section.contact.lead': 'The fastest way to reach me is on LinkedIn.',
  'changelog.added': 'Added',
  'changelog.changed': 'Changed',
  'changelog.learned': 'Learned',
  'changelog.current': 'Current',
  'case.read': 'Read the case study',
  'case.status.inProgress': 'In development',
  'case.status.production': 'In production',
  'case.status.delivered': 'Delivered',
  'case.status.completed': 'Completed',
  'case.team': 'Team',
  'case.stack': 'Stack',
  'case.links': 'Links',
  'case.media': 'Screens',
  'case.back': 'Back to home',
  'case.architecture': 'Architecture',
  'wallpaper.label': 'Wallpaper',
  'theme.toggle': 'Toggle light and dark theme',
  'lang.switch': 'Português',
  'footer.note': 'Built with Astro and Material You. Open source on GitHub.',
  'skip.link': 'Skip to content',
};

export const ui: Record<Locale, Record<UiKey, string>> = { 'pt-br': ptBr, en };

export function t(locale: Locale, key: UiKey): string {
  return ui[locale][key];
}
