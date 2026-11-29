import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { CurvasDeNivel } from '@/components/rio/Rio';

export default function NotFound() {
  return (
    <main id="conteudo-principal" className="relative flex min-h-screen items-center justify-center overflow-hidden px-4">
      <CurvasDeNivel className="absolute inset-0 h-full w-full text-linha-forte/60" />
      <div className="relative max-w-lg text-center">
        <p aria-hidden className="flex justify-center gap-2 font-display text-7xl font-extrabold tracking-tight sm:text-8xl">
          <span className="rounded-2xl border border-linha bg-cartao px-4 py-1 text-tinta">4</span>
          <span className="rounded-2xl bg-tucupi px-4 py-1 text-sobre-destaque">0</span>
          <span className="rounded-2xl border border-linha bg-cartao px-4 py-1 text-tinta">4</span>
        </p>
        <h1 className="mt-8 font-display text-4xl font-extrabold tracking-tight text-tinta">Este igarapé não tem saída</h1>
        <p className="mt-3 text-base leading-relaxed text-tinta-2">
          O conteúdo que você procurou não existe ou mudou de endereço. Volte para a página inicial e siga o curso por lá.
        </p>
        <Link
          href="/"
          className="group mt-8 inline-flex items-center gap-2 rounded-full bg-tinta px-6 py-3.5 text-base font-bold text-fundo transition-transform duration-300 ease-fluid active:scale-[0.97]"
        >
          Voltar ao início
          <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:rotate-45" />
        </Link>
      </div>
    </main>
  );
}
