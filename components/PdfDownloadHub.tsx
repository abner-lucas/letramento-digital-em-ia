'use client';

import Link from 'next/link';
import { CheckCircle, Download, Printer } from 'lucide-react';
import { TituloSecao } from './rio/Rio';
import { COR_MODULO } from './rio/cores';
import { Cascata, ItemCascata } from './movimento/Revelar';

// GitHub Pages publica o site num subcaminho; arquivos de public/ precisam dele.
const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? '';

const APOSTILAS = [
  {
    id: 1,
    title: 'Apostila 01 · Fundamentos',
    subtitle: 'Como a inteligência artificial pensa?',
    pages: '13 páginas',
    pdf: 'modulo-1-fundamentos.pdf',
    pdfLabel: 'Baixar PDF oficial',
    hours: '4 horas',
    highlights: 'Tokens, farinha de mandioca, embeddings, alucinações, 4 regras de ouro e testes práticos.',
  },
  {
    id: 2,
    title: 'Apostila 02 · Engenharia de prompts e tabuleiro',
    subtitle: 'A arte de comandar e ferramentas gratuitas',
    pages: 'PDF complementar · 14 págs.',
    pdf: 'modulo-2-complemento-ferramentas.pdf',
    pdfLabel: 'PDF: complemento ferramentas',
    hours: '6 horas',
    highlights: 'Matriz PACIF, exemplos no prompt com casos do Ver o Peso, encadeamento e comparação de 6 IAs.',
  },
  {
    id: 3,
    title: 'Apostila 03 · Identificação de vieses',
    subtitle: 'A IA também reproduz preconceitos?',
    pages: '10 páginas',
    pdf: 'modulo-3-identificacao-de-vieses.pdf',
    pdfLabel: 'Baixar PDF oficial',
    hours: '4 horas',
    highlights: 'Metáfora da rede de pesca, dados do Norte global, 4 tipos de viés e frases de blindagem.',
  },
  {
    id: 4,
    title: 'Apostila 04 · Projeto final comunitário',
    subtitle: 'Construindo seu próprio assistente',
    pages: '24 páginas',
    pdf: 'modulo-4-chatbot-projeto-final.pdf',
    pdfLabel: 'Baixar PDF oficial',
    hours: '6 horas',
    highlights: 'Jornada da persona, árvore de decisão, salvaguarda de emergência, checklist e apresentação.',
  },
];

export default function PdfDownloadHub() {
  return (
    <div>
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <TituloSecao
          numero="05"
          rotulo="Material didático completo"
          titulo="Apostilas oficiais para ler sem internet"
          texto="Os PDFs oficiais para baixar, ler no celular ou imprimir em A4 — e uma versão de leitura na tela para cada módulo."
        />
        <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-linha bg-cartao px-4 py-2 font-mono text-xs text-tinta-2 md:self-auto">
          <CheckCircle className="h-4 w-4 text-destaque" />
          uso educacional livre
        </span>
      </div>

      <Cascata className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {APOSTILAS.map((doc) => {
          const cor = COR_MODULO[doc.id];
          return (
            <ItemCascata key={doc.id} className="group relative flex flex-col pt-5">
              {/* Orelha de pasta na cor do módulo */}
              <span aria-hidden className={`absolute left-5 top-0 h-7 w-24 rounded-t-xl ${cor.preenche}`} />
              <article className="relative flex flex-1 flex-col rounded-3xl rounded-tl-none border border-linha bg-cartao p-6 transition-all duration-500 ease-fluid group-hover:-translate-y-1 group-hover:shadow-xl group-hover:shadow-black/10">
                <div className="flex items-center justify-between font-mono text-xs text-tinta-3">
                  <span>{doc.pages}</span>
                  <span className={`font-semibold ${cor.texto}`}>{doc.hours}</span>
                </div>
                <h3 className="mt-4 font-display text-xl font-extrabold leading-tight tracking-tight text-tinta">{doc.title}</h3>
                <p className="mt-1 text-sm font-semibold text-tinta-2">{doc.subtitle}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-tinta-3">{doc.highlights}</p>
                <div className="mt-6 flex flex-col gap-2 border-t border-linha pt-4">
                  <a
                    href={`${BASE}/apostilas/${doc.pdf}`}
                    download
                    className="flex min-h-11 items-center justify-center gap-2 rounded-full bg-tinta px-4 text-sm font-bold text-fundo transition-transform duration-300 ease-fluid active:scale-[0.97]"
                  >
                    <Download className="h-4 w-4" />
                    {doc.pdfLabel}
                    <span className="sr-only"> do módulo {doc.id}</span>
                  </a>
                  <Link
                    href={`/modulo/${doc.id}/apostila`}
                    className="flex min-h-11 items-center justify-center gap-2 rounded-full border border-linha-forte px-4 text-sm font-bold text-tinta transition-colors hover:bg-painel"
                  >
                    <Printer className="h-4 w-4" />
                    Ler na tela / imprimir
                    <span className="sr-only"> o módulo {doc.id}</span>
                  </Link>
                </div>
              </article>
            </ItemCascata>
          );
        })}
      </Cascata>
    </div>
  );
}
