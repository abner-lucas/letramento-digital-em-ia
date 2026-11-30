import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/HeroSection';
import TaglineReveal from '@/components/TaglineReveal';
import ModuleCard from '@/components/ModuleCard';
import PdfDownloadHub from '@/components/PdfDownloadHub';
import Footer from '@/components/Footer';
import PerguntasFrequentes from '@/components/PerguntasFrequentes';
import { Cascata, ItemCascata, Revelar } from '@/components/movimento/Revelar';
import { IndicadorSecoes } from '@/components/movimento/Navegacao';
import { CantosDeCorte, Correnteza, Meandro, Secao, TituloSecao } from '@/components/rio/Rio';
import { COR_MODULO } from '@/components/rio/cores';
import { COURSE_INFO, COURSE_MODULES } from '@/data/courseData';

const SECOES = [
  { id: 'inicio', rotulo: 'Início' },
  { id: 'beneficios', rotulo: 'Problema e solução' },
  { id: 'metodologia', rotulo: 'Método' },
  { id: 'modulos', rotulo: 'Módulos' },
  { id: 'apostilas', rotulo: 'Apostilas' },
  { id: 'regras', rotulo: 'Regras de ouro' },
  { id: 'faq', rotulo: 'Dúvidas' },
  { id: 'sobre', rotulo: 'Sobre' },
];

// Benefícios reescritos a partir do que as apostilas prometem (sem números sem fonte).
const BENEFICIOS = [
  {
    titulo: 'Autonomia sem dependência técnica',
    destaque: 'Comandos estruturados com a matriz PACIF',
    texto: 'aprenda a formular instruções claras no celular, sem precisar de programação ou computador potente.',
  },
  {
    titulo: 'Menos alucinações, mais conferência',
    destaque: 'A regra do “confia, mas confere”',
    texto: 'entenda como a IA calcula a palavra mais provável e por que números, datas e citações sempre precisam de verificação.',
  },
  {
    titulo: 'Auditoria de vieses regionais',
    destaque: 'Proteção aos saberes amazônicos',
    texto: 'perceba quando a resposta apaga cidades, ciência e saberes tradicionais da Amazônia — e corrija com o seu prompt.',
  },
  {
    titulo: 'Construção de assistentes comunitários',
    destaque: 'Árvores de decisão com salvaguarda',
    texto: 'planeje um chatbot que resolve um problema real do bairro e sabe quando encaminhar para ajuda humana.',
  },
];

const PASSOS = [
  { verbo: 'Desmistificar', texto: 'Compreenda tokens, probabilidade de palavras e por que a máquina não possui sentimentos nem consciência.' },
  { verbo: 'Comandar', texto: 'Aplique a matriz PACIF para estruturar papel, ação, contexto, instruções e formato, com respostas sob medida.' },
  { verbo: 'Auditar', texto: 'Questione as respostas, cace vieses e use frases que valorizam os saberes dos povos da floresta.' },
  { verbo: 'Construir', texto: 'Planeje persona, árvore de decisão e prompt de sistema, e apresente seu projeto em 5 minutos.' },
];

const TERMOS = [
  'tokens', 'mandioca ralada', 'embeddings', 'probabilidade', 'alucinação', 'confia, mas confere', 'zero-shot', 'few-shot',
  'matriz PACIF', 'persona', 'viés regional', 'frases mágicas', 'árvore de decisão', 'prompt de sistema', 'salvaguarda',
];

const FAQS = [
  {
    q: 'Preciso saber programar ou ter computador para fazer o curso?',
    a: 'Não. O curso foi planejado para o celular, com navegadores comuns e plataformas gratuitas de inteligência artificial. O foco é raciocínio crítico, comandos em língua portuguesa e solução de problemas locais.',
  },
  {
    q: 'O conteúdo e as apostilas são gratuitos?',
    a: 'Sim. O curso é promovido por PRODEPA, Instituto iSACI e IFPA, com apoio do Governo do Pará. As aulas online e as apostilas são de acesso livre e nunca pedem dados bancários.',
  },
  {
    q: 'Como estudar caso eu não tenha internet contínua?',
    a: 'Baixe a apostila oficial em PDF de cada módulo para ler no aparelho ou imprimir em papel A4. Cada módulo também tem uma versão para leitura na tela com botão de impressão.',
  },
  {
    q: 'O que é a metodologia PACIF ensinada no Módulo 2?',
    a: 'A matriz PACIF é um método para criar comandos eficazes: Papel da IA, Ação requisitada, Contexto da situação, Instruções de restrição e Formato da resposta. Ela reduz respostas genéricas e o risco de a IA inventar informações.',
  },
  {
    q: 'Como o curso trata os estereótipos sobre a Amazônia nos modelos de IA?',
    a: 'No Módulo 3, os estudantes aprendem a detectar quando as respostas apagam cientistas, cidades e realidades locais, e usam “frases mágicas” para pedir diversidade e respeito aos saberes tradicionais.',
  },
  {
    q: 'Qual é o projeto prático final desenvolvido?',
    a: 'No Módulo 4, cada estudante planeja um chatbot com árvore de decisão, prompt de sistema e encaminhamento obrigatório para emergências, testa com cinco pessoas e apresenta o projeto em 5 minutos.',
  },
  {
    q: 'Professores podem adotar este material em turmas do estado?',
    a: 'Sim. É material didático de uso educacional: escolas públicas e projetos sociais podem usar as fichas, exercícios e quizzes em sala de aula.',
  },
  {
    q: 'Como funciona a avaliação de aprendizagem?',
    a: 'Cada módulo traz um quiz interativo com resposta comentada e uma missão prática para trazer à turma.',
  },
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <IndicadorSecoes secoes={SECOES} />

      <main id="conteudo-principal" className="flex-1">
        <HeroSection />
        <TaglineReveal />

        {/* Problema e solução: título fixo à esquerda, lista editorial à direita */}
        <Secao id="beneficios">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <TituloSecao
                numero="02"
                rotulo="Problema e solução"
                titulo="Da caixa-preta passiva ao domínio da ferramenta"
                texto="Muita gente usa inteligência artificial recebendo respostas genéricas ou acreditando em fatos inventados. O método transforma curiosidade em competência analítica."
              />
            </div>
            <Cascata como="ol" className="border-t border-linha">
              {BENEFICIOS.map((b, i) => (
                <ItemCascata key={b.titulo} como="li" className="group grid grid-cols-[3rem_1fr] gap-4 border-b border-linha py-7 sm:grid-cols-[4.5rem_1fr]">
                  <span className="font-mono text-sm font-bold text-destaque transition-transform duration-500 ease-fluid group-hover:translate-x-1">
                    /{String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-display text-2xl font-extrabold tracking-tight text-tinta">{b.titulo}</h3>
                    <p className="mt-2 text-base leading-relaxed text-tinta-2">
                      <strong className="font-semibold text-tinta">{b.destaque}</strong> — {b.texto}
                    </p>
                  </div>
                </ItemCascata>
              ))}
            </Cascata>
          </div>
        </Secao>

        {/* Método: quatro paradas ao longo do rio */}
        <Secao id="metodologia" palco>
          <TituloSecao
            numero="03"
            rotulo="Passo a passo formativo"
            titulo="Quatro paradas para dominar a inteligência artificial"
            texto="Entender, comandar, questionar e criar: o caminho de quem produz tecnologia em vez de apenas consumi-la."
          />
          <div className="relative mt-14">
            <svg aria-hidden viewBox="0 0 1000 60" preserveAspectRatio="none" className="absolute inset-x-0 top-6 hidden h-14 w-full text-linha-forte lg:block">
              <path d="M0 30 C 125 0, 125 60, 250 30 S 375 0, 500 30 S 625 60, 750 30 S 875 0, 1000 30" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="6 8" />
            </svg>
            <Cascata como="ol" className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {COURSE_MODULES.map((m, i) => {
                const cor = COR_MODULO[m.id];
                return (
                  <ItemCascata key={m.id} como="li" className="group relative flex flex-col">
                    <span className={`relative z-10 grid h-14 w-14 place-items-center rounded-2xl font-display text-xl font-extrabold ${cor.preenche} ${cor.sobre} transition-transform duration-500 ease-fluid group-hover:-rotate-6`}>
                      0{m.id}
                    </span>
                    <div className="mt-5 flex flex-1 flex-col rounded-3xl border border-linha bg-cartao p-6">
                      <h3 className="font-display text-3xl font-extrabold tracking-tight text-tinta">{PASSOS[i].verbo}</h3>
                      <p className="mt-3 flex-1 text-[15px] leading-relaxed text-tinta-2">{PASSOS[i].texto}</p>
                      <Link href={`/modulo/${m.id}`} className={`group/l mt-6 inline-flex items-center justify-between border-t border-linha pt-4 font-mono text-sm font-medium ${cor.texto}`}>
                        Módulo {m.id} · {m.hours} h
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/l:rotate-45" />
                      </Link>
                    </div>
                  </ItemCascata>
                );
              })}
            </Cascata>
          </div>
        </Secao>

        <div className="py-10" aria-label="Termos do curso">
          <Correnteza termos={TERMOS} />
        </div>

        {/* Módulos */}
        <Secao id="modulos">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <TituloSecao
              numero="04"
              rotulo="Estrutura curricular"
              titulo="Os quatro módulos, cada um com sua cor da várzea"
              texto="Cada etapa combina laboratório interativo no navegador com a apostila oficial para estudo individual."
            />
            <Revelar className="shrink-0">
              <Link href="/#apostilas" className="group inline-flex items-center gap-2 font-mono text-sm font-medium text-destaque">
                ver apostilas oficiais
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:rotate-45" />
              </Link>
            </Revelar>
          </div>
          <Cascata className="mt-12 grid gap-6 md:grid-cols-2">
            {COURSE_MODULES.map((module) => (
              <ItemCascata key={module.id} className="h-full">
                <ModuleCard module={module} />
              </ItemCascata>
            ))}
          </Cascata>
        </Secao>

        {/* Apostilas */}
        <Secao id="apostilas" className="bg-painel">
          <PdfDownloadHub />
        </Secao>

        {/* Regras de ouro */}
        <Secao id="regras" palco>
          <TituloSecao
            numero="06"
            rotulo="Uso ético e responsável"
            titulo="As 4 regras de ouro repetidas em todas as aulas"
            texto="Uma ferramenta poderosa exige responsabilidade. Um facão bem afiado ajuda muito na roça, mas precisa ser usado com cuidado."
          />
          <Cascata como="ol" className="mt-12 grid gap-4 md:grid-cols-2">
            {COURSE_INFO.goldenRules.map((r) => (
              <ItemCascata key={r.num} como="li" className="group relative overflow-hidden rounded-3xl border border-linha bg-cartao p-7">
                <CantosDeCorte />
                <span aria-hidden className="pointer-events-none absolute -right-3 -top-8 font-display text-[8rem] font-extrabold leading-none text-tinta/5 transition-transform duration-700 ease-fluid group-hover:-translate-y-2">
                  {r.num}
                </span>
                <span className="font-mono text-sm font-bold text-destaque">regra {String(r.num).padStart(2, '0')}</span>
                <h3 className="mt-2 font-display text-2xl font-extrabold tracking-tight text-tinta">{r.title}</h3>
                <p className="relative mt-2 text-[15px] leading-relaxed text-tinta-2">{r.desc}</p>
              </ItemCascata>
            ))}
          </Cascata>
        </Secao>

        {/* Perguntas frequentes */}
        <Secao id="faq">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <TituloSecao numero="07" rotulo="Tire suas dúvidas" titulo="Perguntas frequentes" texto="Tudo o que você precisa saber para começar a estudar hoje mesmo." />
              <Meandro className="mt-8" />
            </div>
            <PerguntasFrequentes itens={FAQS} />
          </div>
        </Secao>

        {/* Chamada final */}
        <section id="sobre" aria-labelledby="sobre-titulo" className="px-2 pb-3 sm:px-3">
          <Revelar className="grao relative overflow-hidden rounded-[2.25rem] bg-tucupi px-6 py-16 text-sobre-destaque sm:px-12 sm:py-20">
            <svg aria-hidden viewBox="0 0 1200 400" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full text-sobre-destaque/15">
              {[0, 1, 2, 3, 4].map((i) => (
                <path key={i} d={`M-20 ${90 + i * 60} C 300 ${20 + i * 60}, 500 ${200 + i * 50}, 800 ${100 + i * 60} S 1100 ${40 + i * 60}, 1240 ${140 + i * 55}`} fill="none" stroke="currentColor" strokeWidth="1.5" />
              ))}
            </svg>
            <div className="relative mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 md:flex-row md:items-end">
              <div className="max-w-2xl">
                <span className="font-mono text-sm font-bold">acesso público e gratuito</span>
                <h2 id="sobre-titulo" className="mt-3 font-display text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl">
                  Sem custo, sem cartão e sem pegadinha.
                </h2>
                <p className="mt-4 text-base leading-relaxed sm:text-lg">
                  Curso promovido por PRODEPA, iSACI e IFPA, com apoio do Governo do Pará. Material didático de autoria de {COURSE_INFO.author} (
                  {COURSE_INFO.institution}), tutor do curso.
                </p>
              </div>
              <Link
                href="/modulo/1"
                className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-sobre-destaque px-7 py-4 text-base font-bold text-farinha transition-transform duration-300 ease-fluid hover:-translate-y-0.5 active:scale-[0.97]"
              >
                Começar o curso agora
                <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" />
              </Link>
            </div>
          </Revelar>
        </section>
      </main>

      <Footer />
    </div>
  );
}
