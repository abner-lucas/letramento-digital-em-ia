import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import TurmaControlada from '@/components/plano/TurmaControlada';

export function generateStaticParams() {
  return [{ id: '1' }];
}

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  if (id !== '1') return {};
  return {
    title: 'Módulo 1 — Atividades da turma',
    description:
      'Atividades no celular dos três encontros do Módulo 1 (Breves / Marajó): tipos de IA, tokens, embeddings, caminho da resposta no tldraw, alucinações e regras de ouro.',
  };
}

export default async function TurmaModuloPage({ params }: Props) {
  const { id } = await params;
  if (id !== '1') {
    notFound();
  }

  return <TurmaControlada />;
}
