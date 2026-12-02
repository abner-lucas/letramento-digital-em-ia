import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import PainelControleTurma from '@/components/plano/PainelControleTurma';

export function generateStaticParams() {
  return [{ id: '1' }];
}

export const metadata: Metadata = {
  title: 'Controle da aula · Módulo 1',
  // Só para o professor: sem link público e fora dos buscadores.
  robots: { index: false, follow: false },
};

export default async function ControlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (id !== '1') notFound();
  return (
    <main id="conteudo-principal" className="min-h-screen px-4 pb-16 pt-6 sm:px-6">
      <Link href="/modulo/1/plano" className="mx-auto mb-6 flex max-w-2xl items-center gap-1.5 text-sm font-semibold text-tinta-2 hover:text-tinta">
        <ArrowLeft className="h-4 w-4" /> Plano do professor
      </Link>
      <PainelControleTurma />
    </main>
  );
}
