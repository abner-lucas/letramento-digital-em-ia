'use client';

import { useState } from 'react';
import { Layers, Sparkles, Hash, Info } from 'lucide-react';

const SAMPLE_PHRASES = [
  "Eu amo o açaí com farinha de tapioca no Guamá",
  "O rio Guamá banha Belém com marés fortes",
  "A maniçoba ferve durante sete dias na panela",
  "Inteligência Artificial prevê a próxima palavra provável"
];

// Simple syllable/morpheme token simulation matching the pedagogical explanation in the slides
function simulateTokens(text: string): string[] {
  if (!text.trim()) return [];
  const words = text.trim().split(/\s+/);
  const tokens: string[] = [];

  words.forEach((w) => {
    // If word contains special regional terms, split like tokenizer
    const lower = w.toLowerCase().replace(/[.,!?;:]/g, '');
    if (lower === 'açaí') {
      tokens.push('aça');
      tokens.push('í');
    } else if (lower === 'açaízeiro') {
      tokens.push('açaí');
      tokens.push('zeiro');
    } else if (lower === 'mandioca') {
      tokens.push('mandi');
      tokens.push('oca');
    } else if (lower.length > 7) {
      tokens.push(w.slice(0, Math.ceil(w.length / 2)));
      tokens.push(w.slice(Math.ceil(w.length / 2)));
    } else {
      tokens.push(w);
    }
  });

  return tokens;
}

export default function TokenVisualizer() {
  const [inputText, setInputText] = useState(SAMPLE_PHRASES[0]);

  const tokens = simulateTokens(inputText);
  const wordCount = inputText.trim() ? inputText.trim().split(/\s+/).length : 0;
  const tokenCount = tokens.length;
  const ratio = wordCount > 0 ? (tokenCount / wordCount).toFixed(2) : '0';

  const tokenColors = [
    'bg-destaque/15 text-destaque border-destaque/25',
    'bg-blue-500/15 text-blue-800 dark:text-blue-200 border-blue-500/30',
    'bg-amber-500/15 text-amber-800 dark:text-amber-200 border-amber-500/30',
    'bg-purple-500/15 text-purple-800 dark:text-purple-200 border-purple-500/30',
    'bg-teal-500/15 text-teal-800 dark:text-teal-200 border-teal-500/30',
    'bg-indigo-500/15 text-indigo-800 dark:text-indigo-200 border-indigo-500/30'
  ];

  return (
    <div className="bg-cartao rounded-xl border border-linha shadow-xs overflow-hidden">
      <div className="p-5 sm:p-6 border-b border-linha palco grao bg-fundo text-tinta">
        <div className="flex items-center gap-2 text-xs font-semibold text-destaque uppercase tracking-wider mb-1">
          <Layers className="w-4 h-4" />
          <span>Experimento Interativo do Módulo 1</span>
        </div>
        <h4 className="text-xl sm:text-2xl font-bold font-display text-tinta">
          Simulador de Tokenização: A Mandioca Ralada em Pedacinhos
        </h4>
        <p className="text-sm text-tinta-2 mt-1">
          Veja como a rede neural &lsquo;rala&rsquo; o texto humano em tokens para transformá-los em números.
        </p>

        {/* Quick Sample Selector */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs text-tinta-3 mr-1">Exemplos paraenses:</span>
          {SAMPLE_PHRASES.map((phrase, i) => (
            <button
              key={i}
              onClick={() => setInputText(phrase)}
              className="px-3 py-1.5 text-xs rounded-md palco bg-painel text-tinta-2 hover:text-tinta hover:bg-cartao-2 transition-colors truncate max-w-[260px]"
            >
              {phrase}
            </button>
          ))}
        </div>
      </div>

      <div className="p-5 sm:p-6 space-y-5">
        <div>
          <label htmlFor="frase-tokens" className="text-sm font-semibold text-tinta-2 block mb-1.5">
            Digite sua própria frase para ver a quebra de tokens:
          </label>
          <input
            id="frase-tokens"
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm sm:text-[15px] bg-painel border border-linha rounded-lg focus:outline-none focus:ring-1 focus:ring-destaque text-tinta"
            placeholder="Digite algo sobre o seu bairro ou a Amazônia..."
          />
        </div>

        {/* Tokens Display */}
        <div className="p-4 bg-painel/70 rounded-lg border border-linha">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-sm">
            <span className="font-semibold text-tinta">
              Tokens Gerados ({tokenCount} pedacinhos):
            </span>
            <div className="flex items-center gap-3 text-tinta-3 font-mono text-xs">
              <span>Palavras: <strong>{wordCount}</strong></span>
              <span>·</span>
              <span>Tokens: <strong>{tokenCount}</strong></span>
              <span>·</span>
              <span>Taxa: <strong>{ratio} tokens/palavra</strong></span>
            </div>
          </div>

          <div className="flex flex-wrap gap-2 min-h-[50px] items-center">
            {tokens.length === 0 ? (
              <span className="text-sm text-tinta-3 italic">Digite algo acima para visualizar os tokens...</span>
            ) : (
              tokens.map((token, idx) => {
                const colorClass = tokenColors[idx % tokenColors.length];
                return (
                  <span
                    key={idx}
                    className={`px-3 py-1.5 text-sm font-mono font-medium rounded-md border shadow-2xs transition-transform hover:scale-105 ${colorClass}`}
                  >
                    {token}
                  </span>
                );
              })
            )}
          </div>
        </div>

        {/* Lesson Fact */}
        <div className="flex items-start gap-2.5 p-4 bg-destaque/10 border border-destaque/25 rounded-lg text-sm text-tinta">
          <Info className="w-4 h-4 text-destaque shrink-0 mt-0.5" />
          <p className="leading-relaxed">
            <strong>Você sabia?</strong> Em média, 75 palavras em português viram cerca de 100 tokens. Palavras regionais desconhecidas ou compridas viram 2 ou 3 pedaços. A máquina calcula o próximo pedaço probabilístico com base nessa sequência!
          </p>
        </div>
      </div>
    </div>
  );
}
