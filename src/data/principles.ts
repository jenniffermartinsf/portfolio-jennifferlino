import type { Locale } from '../i18n/ui';

export const PRINCIPLES: Record<Locale, { title: string; text: string }[]> = {
  'pt-br': [
    {
      title: 'Aprendo em público',
      text: 'Compartilho no LinkedIn e no X o que estou construindo e o que deu errado no caminho. Explicar me obriga a entender de verdade.',
    },
    {
      title: 'Penso primeiro em quem usa',
      text: 'Foram 8 anos do outro lado da linha. Antes de escolher a solução, pergunto quem vai usar, em que celular e com que pressa.',
    },
    {
      title: 'Não desisto do bug',
      text: 'Leio o log, reproduzo, escrevo o teste que falha e só então corrijo. Bug resolvido é bug que não volta.',
    },
  ],
  en: [
    {
      title: 'I learn in public',
      text: "I share on LinkedIn and X what I'm building and what went wrong along the way. Explaining forces me to really understand.",
    },
    {
      title: 'Users come first',
      text: 'I spent 8 years on the other end of the line. Before picking a solution, I ask who will use it, on which phone and in what kind of hurry.',
    },
    {
      title: "I don't give up on a bug",
      text: 'I read the log, reproduce it, write the failing test and only then fix it. A fixed bug is one that never comes back.',
    },
  ],
};
