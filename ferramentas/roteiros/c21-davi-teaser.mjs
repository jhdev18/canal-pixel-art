import { salvar, alturaShorts } from './nm.mjs';
import { lerJsonFlexivel } from '../../src/biblioteca.js';
// ISEKAI — Davi: SHORT DE DIVULGAÇÃO do episódio longo 1 (9:16, ~42 s). Reaproveita as cenas do começo do longo
// (gerar o longo antes: node ferramentas/roteiros/c20-davi-longo.mjs) e termina chamando para o episódio completo.
const longo = lerJsonFlexivel('projetos/isekai-davi-longo-01/roteiro.json');
const R = { titulo: 'Reencarnei como cogumelo (divulgação)', narrador: 'Narrador', resolucao: [320, 180], volumeBaloes: 0.4,
  tituloFixo: 'REENCARNEI COMO COGUMELO', cenas: [] };
// [cena do longo, texto novo (ou null = o mesmo)]
const PEGAR = [
  [1, null], [2, null], [3, null], [5, 'Ele sempre entrava na frente dos outros.'],   // sem a 4 (espirro): o "Até que" chega antes de 40%
  [7, 'Até que, numa terça, um garoto chutou a bola de uma menina para a rua.'],   // sem a cena do Vítor: "um garoto"
  [8, null], [9, null], [10, null], [11, null], [12, null], [16, null],
  [90, 'Mas seis heróis já vinham atrás dele. Episódio completo no canal!'],
];
for (const [n, texto] of PEGAR) {
  const c = structuredClone(longo.cenas[n - 1]);
  if (texto) c.narracaoTexto = texto;
  delete c.foco16; delete c.momento;
  if (n === 1) c.subtitulo = 'EPISÓDIO COMPLETO NO CANAL';   // pedido do usuário: chamada junto do título, sem mexer no áudio
  // cenas quase paradas: pulinho do Davi perto do fim da fala (retenção)
  if ([3, 11, 12, 90].includes(n)) {
    const fim = 0.3 + c.narracaoTexto.length * 0.065;
    for (const t of [fim * 0.55, fim - 0.7]) c.acoes.push({ tipo: 'pular', alvo: 'davi', inicio: +t.toFixed(2), duracao: 0.35, altura: 0.25 });
  }
  R.cenas.push(c);
}
// legenda grande embaixo: abaixa a câmera do Shorts (medido com medir-altura-shorts.mjs)
alturaShorts(R.cenas, { 1: -2.5, 2: -1.5, 3: -1, 4: -2.25, 5: -2, 6: -1.75, 7: -1.25, 8: -2, 9: -1, 10: -1, 12: -0.25 });
salvar('isekai-davi-teaser', [
  'ISEKAI — Davi: Short de divulgação do episódio longo 1 (gerado por ferramentas/roteiros/c21-davi-teaser.mjs).',
  'Cenas tiradas do começo do longo; última cena chama para o episódio completo.',
], R);
