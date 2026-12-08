// Legenda em arquivo (.srt) para subir no YouTube (botão CC) — usada no vídeo LONGO, que vai sem legenda gravada na imagem
// (pedido do usuário, 08/12/2026). Tempos: os mesmos da legenda do motor (palavras alinhadas pelo que é falado; sem áudio, estimados).
//   npm run legenda-srt -- <projeto>   ->  projetos/<projeto>/saida/legenda.srt
import fs from 'node:fs';
import path from 'node:path';
import { carregarConfig } from './config.js';
import { caminhoProjeto, lerRoteiro, encontrarNarracoes } from './projeto.js';
import { resolverRoteiro } from '../motor/compartilhado/linhaDoTempo.js';

const tempo = (t) => { const ms = Math.max(0, Math.round(t * 1000)), h = Math.floor(ms / 3600000), m = Math.floor(ms / 60000) % 60, s = Math.floor(ms / 1000) % 60;
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')},${String(ms % 1000).padStart(3, '0')}`; };

export async function gerarSrt(nome) {
  const cfg = carregarConfig(), dir = caminhoProjeto(nome), bruto = lerRoteiro(dir);
  let narr = { mapa: new Map() };
  try { narr = await encontrarNarracoes(dir, bruto, cfg.ffmpeg); } catch (e) { console.log(`  (sem áudio da narração: ${String(e.message).split('\n')[0]} — tempos ESTIMADOS)`); }
  // liga a legenda só para calcular os tempos (o vídeo continua sem legenda gravada); grupos de até ~42 letras = 1 linha de CC
  const copia = { ...bruto, legendasNarracao: true, legendaEstilo: 'palavra', legendaLetras: 42, cenas: bruto.cenas.map((c) => ({ ...c, legendaNarracao: true })) };
  const r = resolverRoteiro(copia, narr.mapa, { fps: 30 });
  const blocos = [];
  for (const c of r.cenas) for (const g of c.legendasNarracao || []) {
    const ini = c.inicio + (g.palavras?.[0]?.ini ?? g.ini), fim = c.inicio + (g.palavras?.at(-1)?.fim ?? g.fim);
    blocos.push({ ini, fim: Math.min(Math.max(fim, ini + 0.6), c.inicio + c.duracao), texto: g.texto });
  }
  for (let i = 0; i < blocos.length - 1; i++) blocos[i].fim = Math.min(Math.max(blocos[i].fim, blocos[i].ini + 0.6), blocos[i + 1].ini);
  const txt = blocos.map((b, i) => `${i + 1}\n${tempo(b.ini)} --> ${tempo(b.fim)}\n${b.texto}\n`).join('\n');
  const saida = path.join(dir, 'saida'); fs.mkdirSync(saida, { recursive: true });
  const arq = path.join(saida, 'legenda.srt'); fs.writeFileSync(arq, txt);
  console.log(`✔ ${arq}\n  ${blocos.length} legendas, ${narr.mapa.size ? 'tempos reais da narração' : 'tempos estimados (sem áudio)'}.\n  No YouTube Studio: Legendas > Adicionar > Enviar arquivo > "Com marcação de tempo".`);
}
