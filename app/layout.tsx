import type { Metadata, Viewport } from 'next';
// Fontes guardadas no projeto: o next/font/google baixa no build e falhou no GitHub Actions.
import localFont from 'next/font/local';
import { BarraProgresso, ProvedorMovimento, VoltarAoTopo } from '@/components/movimento/Navegacao';
import Cortina from '@/components/rio/Cortina';
import './globals.css';

const titulo_ = localFont({ src: './fonts/bricolage.woff2', variable: '--fonte-titulo', display: 'swap', weight: '500 800' });
const corpo = localFont({ src: './fonts/figtree.woff2', variable: '--fonte-corpo', display: 'swap', weight: '400 700' });
const mono = localFont({ src: './fonts/jetbrains-mono.woff2', variable: '--fonte-mono', display: 'swap', weight: '400 700' });

const titulo = 'Letramento digital em inteligência artificial | Amazônia e comunidade';

export const metadata: Metadata = {
  title: { default: titulo, template: '%s | Letramento Digital em IA' },
  description:
    'Formação crítica e prática em inteligência artificial para estudantes e moradores de Belém do Pará. Curso promovido por PRODEPA, iSACI e IFPA, com apoio do Governo do Pará.',
  openGraph: {
    title: titulo,
    description: 'Aprenda a entender, comandar, auditar e construir inteligência artificial com foco comunitário na Amazônia.',
    type: 'website',
    locale: 'pt_BR',
  },
  twitter: {
    card: 'summary_large_image',
    title: titulo,
    description: 'Curso gratuito de letramento digital em inteligência artificial para a juventude de Belém do Pará.',
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#f3ecdf' },
    { media: '(prefers-color-scheme: dark)', color: '#11100d' },
  ],
};

// Aplica o tema e marca a visita antes da primeira pintura (sem piscar).
const SCRIPT_INICIAL = `try{var t=localStorage.getItem('tema');document.documentElement.classList.toggle('dark',t?t==='escuro':matchMedia('(prefers-color-scheme: dark)').matches);if(sessionStorage.getItem('visitado'))document.documentElement.setAttribute('data-visitado','');sessionStorage.setItem('visitado','1')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${titulo_.variable} ${corpo.variable} ${mono.variable} scroll-smooth`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SCRIPT_INICIAL }} />
      </head>
      <body className="min-h-screen bg-fundo text-tinta antialiased font-sans" suppressHydrationWarning>
        <Cortina />
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[110] focus:px-4 focus:py-2 focus:bg-tucupi focus:text-sobre-destaque focus:font-semibold focus:rounded-full focus:shadow-xl"
        >
          Pular para o conteúdo principal
        </a>
        <ProvedorMovimento>
          <BarraProgresso />
          {children}
          <VoltarAoTopo />
        </ProvedorMovimento>
      </body>
    </html>
  );
}
