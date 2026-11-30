/** Cada módulo ganha uma cor da várzea. Classes completas para o Tailwind encontrar. */
export const COR_MODULO: Record<number, { nome: string; preenche: string; texto: string; borda: string; suave: string; sobre: string }> = {
  1: { nome: 'tucupi', preenche: 'bg-tucupi', texto: 'text-destaque', borda: 'border-destaque/40', suave: 'bg-destaque/10', sobre: 'text-sobre-destaque' },
  2: { nome: 'igarapé', preenche: 'bg-igarape', texto: 'text-igarape-texto', borda: 'border-igarape-texto/40', suave: 'bg-igarape-texto/10', sobre: 'text-farinha' },
  3: { nome: 'açaí', preenche: 'bg-acai', texto: 'text-acai-texto', borda: 'border-acai-texto/40', suave: 'bg-acai-texto/10', sobre: 'text-farinha' },
  4: { nome: 'urucum', preenche: 'bg-urucum', texto: 'text-urucum-texto', borda: 'border-urucum-texto/40', suave: 'bg-urucum-texto/10', sobre: 'text-farinha' },
};
