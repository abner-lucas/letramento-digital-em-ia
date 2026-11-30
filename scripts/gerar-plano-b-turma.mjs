// Gera a versão da turma do Plano B: o mesmo arquivo sem a aba e a tela do professor (que trazem os gabaritos).
// Uso: node scripts/gerar-plano-b-turma.mjs  (rode sempre que editar encontro-3-offline.html)
import { readFileSync, writeFileSync } from 'node:fs';

const origem = 'public/plano-b/encontro-3-offline.html';
const destino = 'public/plano-b/encontro-3-turma.html';
let s = readFileSync(origem, 'utf8');

function cortar(inicio, fim) {
  const a = s.indexOf(inicio), b = s.indexOf(fim, a);
  if (a < 0 || b < 0) throw new Error(`Marcador não encontrado: ${a < 0 ? inicio : fim}`);
  s = s.slice(0, a) + s.slice(b);
}

// Tela do professor: do comentário que a abre até o comentário do laboratório.
cortar('<!-- ============================================================ -->\n<!-- PLANO DO PROFESSOR', '<!-- ============================================================ -->\n<!-- LABORATÓRIO DA TURMA');
// Aba do professor no menu.
cortar('      <a href="#professor"', '      <a href="#laboratorio"');
s = s.replace("(location.hash || '#professor')", "(location.hash || '#laboratorio')");
s = s.replace('<title>', '<title>Turma · ').replace('Encontro 3 · Plano B<small>', 'Encontro 3 · Laboratório<small>');

// Conferência: nada do professor pode sobrar.
for (const proibido of ['id="professor"', 'Gabarito:', 'href="#professor"', 'data-campo="prof.']) {
  if (s.includes(proibido)) throw new Error(`A versão da turma ainda contém ${proibido}`);
}
writeFileSync(destino, s);
console.log(`Gerado ${destino}`);
