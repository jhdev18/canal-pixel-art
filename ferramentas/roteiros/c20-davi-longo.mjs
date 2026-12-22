import { cortesZoom, marcar, P, S, a, cena, salvar, base, rostos, enquadrar16 } from './nm.mjs';
// ISEKAI — Davi, EPISÓDIO LONGO 1 (16:9, ~6:30, sem legenda gravada). Texto e intenção de cada cena: projetos/isekai-davi-longo-01/ROTEIRO.md
// RASCUNHO: cada cena tem o cenário, o elenco e o movimento principal da direção do ROTEIRO.md; o acabamento (rostos finos, cortes extras)
// vem depois de o usuário ver o rascunho.
const R = base('Reencarnei como o monstro mais fraco desse mundo');
R.legendasNarracao = false;   // vídeo longo: legenda vai como arquivo .srt (npm run legenda-srt)
R.volumeMusica = 0.65;      // pedido do usuário: fallen-down a 65% (npm run final-musica)
R.postado = true;          // POSTADO (pedido do usuário: não alterar o vídeo longo)
const C = R.cenas;
const F = { figurante: true };

// ---------- câmeras
const CAM = (x, y = 2.2) => ({ x, z: 2.2, y });            // floresta / vila (clareira z 1.2–4.6)
const PERTO = (x, y = 1.6) => ({ x, z: 2.2, y, zoom: 2 });
const RUA = (x) => ({ x, z: 0, y: 2.4 });                 // calçada da frente da rua (z ~0.6)
const SALA = (x = 0) => ({ x, y: 3 });                    // taverna (cômodo)

// ---------- floresta
const FL = 'floresta-isekai-viva';
const ESPADA = (h) => S('e-' + h, 'espada-heroi', 0, 0, { sobre: { id: h, dx: 0.45, dy: 0.8 } });
const REDE = (h, estado = 'vazia') => S('r-' + h, 'rede-heroi', 0, 0, { pose: estado, sobre: { id: h, dx: -0.4, dy: 0.25 } });
const REDEB = (estado = 'parado') => S('rb', 'rede-beto', 0, 0, { pose: estado, sobre: { id: 'beto', dx: 0.55, dy: 0 } });   // quadro com o pé no chão
const davi = (x, z, ex = {}) => P('davi', 'cogumelo-davi', x, z, ex);
const lili = (x, z, ex = {}) => P('lili', 'cogumelo-lili', x, z, ex);
const pipo = (x, z, ex = {}) => P('pipo', 'cogumelo-pipo', x, z, ex);
const COMUNS = ['cogumelo-comum', 'cogumelo-roxo', 'cogumelo-verde'];
const cogs = (lista, ex = {}) => lista.map(([x, z], k) => P('c' + k, COMUNS[k % 3], x, z, { ...F, ...ex }));

// ---------- heróis da caçada (nomeados + 3 figurantes); cada um na sua faixa de z
const HEROIS = [['brutos', 'heroi-brutos', 3.2, 3.0], ['tina', 'heroi-tina', 4.6, 3.8], ['denis', 'heroi-denis', 2.0, 4.2],
  ['h4', 'heroi-aventureiro', 6.0, 2.6], ['h5', 'heroi-aventureira', 7.2, 4.4], ['h6', 'heroi-grandao', 8.4, 3.4]];
const HER = (dx = 0, estados = {}) => HEROIS.flatMap(([id, sp, x, z]) => [P(id, sp, x + dx, z, id.startsWith('h') ? F : {}), ESPADA(id), REDE(id, estados[id] ?? 'comum')]);

// ===================================================================== ATO 1 — GANCHO
// 1. close: a espada desce no Davi e o chapéu voa (título no quadro 0)
C.push(cena('E se você morresse e virasse o monstro mais fraco desse mundo?', {
  titulo: 'REENCARNEI COMO COGUMELO', tituloInicio: 0, tituloDuracao: 3, tituloPosicao: 0.12,
  cenario: FL, transicao: 'corte', camera: { x: -0.3, z: 2.2, y: 1.3, zoom: 2 },
  elementos: [davi(-1, 3, { pose: 'assustado' }), P('denis', 'heroi-denis', 0.8, 3, { virado: 'esquerda' }), ESPADA('denis'), S('chapeu', 'chapeu-davi', -1, 3, { oculto: true, y: 0.94 })],
  acoes: [a(0, 'golpe', { alvo: 'denis', direcao: 'esquerda' }), a(0, 'som', { som: 'dano' }), a(0.02, 'trocar', { alvo: 'davi', estado: 'sem-chapeu-tremendo' }),
    a(0.02, 'aparecer', { alvo: 'chapeu', som: null }), a(0.02, 'pular', { alvo: 'chapeu', para: [-3.6, 0], altura: 1.2, durF: 0.25 }),
    a(0.03, 'tremer', { intensidade: 0.35, durF: 0.08 }), a(0.03, 'flash', { intensidade: 0.4 })],
}));
// 2. ele foge a passinhos, os heróis atrás
C.push(cena('E o mundo inteiro estivesse tentando te capturar?', {
  cenario: FL, camera: CAM(1.4), elementos: [davi(-0.6, 3.2, { pose: 'sem-chapeu' }), ...HER(1.2).filter((e) => !e.id.startsWith('r-'))],
  acoes: [a(0, 'andar', { alvo: 'davi', para: -2.4, durF: 1, som: null }), ...HEROIS.slice(0, 3).map(([id, , x], k) => a(0.05 + k * 0.05, 'andar', { alvo: id, para: x - 1.2, durF: 0.8 }))],
}));
// 3. close no rosto assustado → branco → a rua
C.push(cena('Esse é o Davi. Uma semana antes, ele era um garoto de quinze anos.', {
  cenario: FL, camera: PERTO(-0.4), elementos: [davi(-1, 3, { pose: 'assustado' })],
  acoes: [a(0.05, 'pular', { alvo: 'davi', altura: 0.2, durF: 0.12 }), a(0.4, 'emocao', { alvo: 'davi', icone: 'gota' })],
}));

// ===================================================================== ATO 1b — O DAVI DE ANTES (rua-transito, de dia; zoom 2)
// Mundo normal: rua de bairro de dia; a fila fica na calçada da frente.
// Cada um numa coluna da tela (x − z) a ≥ 1,4 do vizinho; a câmera é acertada pelo enquadrar16 (grupo no meio).
const RT = 'rua-bairro';   // rua de bairro, de dia (casas e biblioteca no fundo): sem ponto de ônibus, sem trânsito nem gente passando
const RUA2 = (x) => ({ x, z: 0, y: 1.4, zoom: 2 });
// todos na CALÇADA DA FRENTE (z -0.75..0.75), em faixas: 0.6 (atrás), 0.15 (fila), -0.3 (na frente); só a bola, a menina e o carro vão ao asfalto
const dh = (x, z = 0.15, ex = {}) => P('dh', 'davi-humano', x, z, ex);
const vitor = (x, z = 0.6, ex = {}) => P('vitor', 'vitor-humano', x, z, ex);
// 4. o Davi chega na fila (o menor de todos) e espirra
C.push(cena('O menor da turma. Espirrava quando ficava nervoso.', {
  cenario: RT, transicao: 'branco', camera: RUA2(0.6), foco16: ['dh', 'menino'], elementos: [dh(-2.0), P('menino', 'aluno', 1.6, 0.15)],
  acoes: [a(0, 'andar', { alvo: 'dh', para: 0.0, durF: 0.5 }), a(0.6, 'espirrar', { alvo: 'dh', duracao: 1, inspira: 0.6 })],
}));
// 5. o Vítor fura a fila (vem por trás e entra na frente do menino, que tropeça para fora); o Davi entra na frente do menino
C.push(cena('E sempre entrava na frente dos outros.', {
  cenario: RT, camera: RUA2(0.6), foco16: ['dh', 'menino', 'vitor'], elementos: [dh(0.0), P('menino', 'aluno', 1.6, 0.15), vitor(-4.0)],
  acoes: [a(0, 'andar', { alvo: 'vitor', para: { x: 3.2, z: 0.6 }, durF: 0.3 }), a(0.3, 'andar', { alvo: 'vitor', para: { x: 3.2, z: 0.15 }, durF: 0.06 }),
    a(0.36, 'pular', { alvo: 'menino', para: { x: -0.4, z: -0.3 }, altura: 0.2, durF: 0.14 }), a(0.4, 'emocao', { alvo: 'menino', icone: 'gota' }),
    a(0.58, 'andar', { alvo: 'dh', para: { x: 1.6, z: 0.15 }, durF: 0.2 }), a(0.85, 'emocao', { alvo: 'vitor', icone: 'raiva' })],
}));
// 6. o Vítor no lugar do menino; o Davi entre os dois; o menino vai embora
C.push(cena('Principalmente na frente do Vítor, que sempre pegava o lugar de alguém.', {
  cenario: RT, camera: RUA2(1.6), foco16: ['dh', 'vitor'], elementos: [dh(1.6), vitor(3.2, 0.15), P('menino', 'aluno', -0.4, -0.3)],
  acoes: [a(0.1, 'andar', { alvo: 'menino', para: -4.4, durF: 0.4 }), a(0.5, 'pular', { alvo: 'dh', altura: 0.15, durF: 0.1 }), a(0.7, 'expressao', { alvo: 'vitor', rosto: 'bravo', durF: 0.3 })],
  momento: 'ponto', saiDeCena: ['menino'],
}));
// 7. terça: o Vítor chuta a bola da menina para a rua; ela corre atrás (a bola e ela vão para o asfalto)
const BOLA = (x, z, ex = {}) => S('bola', 'bola', x, z, ex);
C.push(cena('Até que, numa terça, o Vítor chutou a bola de uma menina para a rua.', {
  cenario: RT, camera: RUA2(1.0), salto: true, foco16: ['vitor', 'menina'],
  elementos: [dh(4.8), vitor(-2.8), P('menina', 'menina-bola', -1.4, 0.15), BOLA(0.4, 0.15)],
  acoes: [a(0.3, 'andar', { alvo: 'vitor', para: -0.4, durF: 0.2 }), a(0.53, 'pular', { alvo: 'bola', para: { x: 2.4, z: 2.2 }, altura: 0.6, durF: 0.12 }),
    a(0.66, 'mover', { alvo: 'bola', para: { x: 4.2, z: 2.6 }, durF: 0.25 }), a(0.58, 'emocao', { alvo: 'vitor', icone: 'nota' }),
    a(0.72, 'correr', { alvo: 'menina', para: { x: 2.4, z: 0.15 }, durF: 0.12 }), a(0.84, 'correr', { alvo: 'menina', para: { x: 3.4, z: 2.6 }, durF: 0.14 }),
    a(0.9, 'andar', { alvo: 'vitor', para: -1.4, durF: 0.1 })],
}));
// 8. vinha um carro (pela direita, no asfalto); a menina parada no meio da rua com a bola
const CARRO = (x, ex = {}) => S('carro', 'carro-vermelho', x, 3.2, ex);
C.push(cena('Vinha um carro.', {
  cenario: RT, camera: RUA2(3.0), momento: 'terca', foco16: ['dh', 'menina'],
  elementos: [dh(4.8), vitor(-1.4), P('menina', 'menina-bola', 3.4, 2.6), BOLA(4.2, 2.6), CARRO(15)],
  acoes: [a(0, 'mover', { alvo: 'carro', para: 9, durF: 1 }), a(0.1, 'som', { som: 'surpresa' }), a(0.3, 'emocao', { alvo: 'dh', icone: '!' }), a(0.55, 'expressao', { alvo: 'menina', rosto: 'assustado', durF: 0.45 })],
}));
// 9. o Davi corre para a rua e empurra a menina para a calçada; freio + flash branco (sem mostrar a batida)
C.push(cena('O Davi entrou na frente. De novo.', {
  cenario: RT, camera: RUA2(3.0), momento: 'terca', foco16: ['dh', 'menina'],
  elementos: [dh(4.8), vitor(-1.4), P('menina', 'menina-bola', 3.4, 2.6), BOLA(4.2, 2.6), CARRO(9)],
  acoes: [a(0, 'correr', { alvo: 'dh', para: { x: 3.8, z: 2.0 }, durF: 0.28 }), a(0.3, 'mover', { alvo: 'menina', para: { x: 2.0, z: 0.6 }, durF: 0.25 }),
    a(0.35, 'mover', { alvo: 'carro', para: 5.6, durF: 0.3 }), a(0.6, 'som', { som: 'erro' }), a(0.66, 'flash', { intensidade: 1, durF: 0.3 }),
    a(0.66, 'tremer', { intensidade: 0.4, durF: 0.15 }), a(0.68, 'sumir', { alvo: 'dh', som: null })],
  saiDeCena: ['dh'],
}));
// 10. a menina a salvo na calçada abraçando a bola; dois vizinhos correm para ajudar; o Vítor parado olhando; tudo fica branco
C.push(cena('A menina ficou bem. E tudo ficou branco.', {
  cenario: RT, camera: RUA2(1.0), momento: 'terca', foco16: ['menina', 'vitor'],
  elementos: [P('menina', 'menina-bola', 2.0, 0.6), BOLA(2.3, 0.6, { sobre: { id: 'menina', dx: 0.3, dy: 0.7 } }), vitor(-1.4),
    P('mo1', 'gari', -6.0, -0.3, F), P('mo2', 'carteiro', 7.0, 0.15, F), CARRO(5.6)],
  acoes: [a(0, 'correr', { alvo: 'mo1', para: 0.4, durF: 0.5 }), a(0, 'correr', { alvo: 'mo2', para: 3.8, durF: 0.5 }), a(0.3, 'expressao', { alvo: 'menina', rosto: 'chorando', durF: 0.6 }),
    a(0.5, 'expressao', { alvo: 'vitor', rosto: 'assustado', durF: 0.5 })],
}));

// ===================================================================== ATO 2 — OS PRIMEIROS DIAS
const TOCO = () => S('toco', 'toco-musgo', 1.0, 4.0);
const PEDRA = () => S('pedra', 'pedra-musgo', 3.4, 3.2);
// 11. ele abre os olhos no chão da floresta
C.push(cena('Ele abriu os olhos no chão de uma floresta.', {
  cenario: FL, transicao: 'branco', camera: PERTO(0), momento: 'acorda', elementos: [davi(0, 3, { pose: 'deitado' }), S('pas', 'passarinho', 2.4, 4.6, { pose: 'parado' })],
  acoes: [a(0.35, 'trocar', { alvo: 'davi', estado: 'deitado-acordando' }), a(0.7, 'trocar', { alvo: 'davi', estado: 'parado' }), a(0.6, 'trocar', { alvo: 'pas', estado: 'voando' }),
    a(0.62, 'mover', { alvo: 'pas', para: [6, 2], durF: 0.38 })],
}));
// 12. tenta coçar a cabeça
C.push(cena('Tentou coçar a cabeça. Não tinha braço.', {
  cenario: FL, camera: PERTO(0), momento: 'acorda', elementos: [davi(0, 3)],
  acoes: [a(0.05, 'pular', { alvo: 'davi', altura: 0.15, durF: 0.12 }), a(0.25, 'pular', { alvo: 'davi', altura: 0.15, durF: 0.12 }), a(0.55, 'emocao', { alvo: 'davi', icone: '?' })],
}));
// 13. as perninhas
C.push(cena('Olhou para baixo. Tinha duas perninhas do tamanho de um dedo.', {
  cenario: FL, camera: PERTO(0, 1.4), momento: 'acorda', elementos: [davi(0, 3)],
  acoes: [a(0.3, 'andar', { alvo: 'davi', para: 0.3, durF: 0.25, som: null }), a(0.6, 'andar', { alvo: 'davi', para: 0, durF: 0.25, som: null }), a(0.9, 'emocao', { alvo: 'davi', icone: '!' })],
}));
// 14. tenta correr: meio palmo
C.push(cena('Tentou correr. Andou meio palmo.', {
  cenario: FL, camera: CAM(0.4), momento: 'acorda', elementos: [davi(0, 3)],
  acoes: [a(0.05, 'correr', { alvo: 'davi', para: 0.5, durF: 0.8 }), a(0.9, 'emocao', { alvo: 'davi', icone: '...' })],
}));
// 15. o chapéu enorme
C.push(cena('E em cima da cabeça, um chapéu maior que ele inteiro.', {
  cenario: FL, camera: PERTO(0.5, 1.9), momento: 'acorda', elementos: [davi(0.5, 3)],
  acoes: [a(0.4, 'pular', { alvo: 'davi', altura: 0.2, durF: 0.12 }), a(0.6, 'tremer', { intensidade: 0.1, durF: 0.1 })],
}));
// 16. a poça em close cobrindo a tela
C.push(cena('Olhou o reflexo numa poça. Tinha renascido como cogumelo.', {
  cenario: FL, camera: CAM(0.5), momento: 'acorda',
  elementos: [davi(0.5, 3), S('poca', 'poca-reflexo', 0, 0, { tela: true, escurecer: 0.7, oculto: true, pose: 'parado' })],
  acoes: [a(0.05, 'aparecer', { alvo: 'poca', som: null }), a(0.55, 'trocar', { alvo: 'poca', estado: 'surpreso', som: 'revelar' }), a(0.8, 'trocar', { alvo: 'poca', estado: 'assustado' })],
}));
// posições do "primeiro dia" (cenas 17–27): Davi no meio, Lili à esquerda, Pipo atrás da pedra
const DIA1 = (o = {}) => [davi(o.dx ?? 0.5, o.dz ?? 3, o.davi || {}), lili(o.lx ?? -1.6, 3.4, o.lili || {}), pipo(o.px ?? 2.6, 3.8, o.pipo || {}), PEDRA()];
// 17. a Lili pula na frente dele, brava
C.push(cena('"Abaixa esse chapéu, novato!", gritou a Lili, uma cogumelo verde e mandona.', {
  cenario: FL, camera: CAM(0.4), momento: 'dia1', elementos: DIA1({ lx: -3.6 }),
  acoes: [a(0, 'pular', { alvo: 'lili', para: -1.6, altura: 0.5, durF: 0.2 }), a(0.2, 'falar', { alvo: 'lili', texto: 'Abaixa esse chapéu, novato!' }),
    a(0.25, 'emocao', { alvo: 'davi', icone: '!' })],
}));
// 18. balões só com bipe: "Onde eu tô?" / "Abaixa!"
C.push(cena('Ela não explicou nada. Só mandou abaixar de novo.', {
  cenario: FL, camera: CAM(-0.4), momento: 'dia1', elementos: DIA1(),
  acoes: [a(0.02, 'falar', { alvo: 'davi', texto: 'Onde eu tô?' }), a(0.55, 'falar', { alvo: 'lili', texto: 'Abaixa!' }), a(0.6, 'pular', { alvo: 'lili', altura: 0.2, durF: 0.12 })],
}));
// 19. o Pipo tremendo atrás da pedra
C.push(cena('Atrás dela, o Pipo, um cogumelo roxo que tremia até com vento.', {
  cenario: FL, camera: PERTO(2.6, 1.7), momento: 'dia1', elementos: DIA1({ pipo: { pose: 'tremendo' } }),
  acoes: [a(0.1, 'andar', { alvo: 'pipo', para: 2.2, durF: 0.3 }), a(0.6, 'emocao', { alvo: 'pipo', icone: 'gota' })],
}));
// 20–25: o esconderijo = toco + duas moitas lado a lado (o toco no meio). Quem se esconde fica logo ATRÁS de uma peça, na MESMA coluna da
// tela (x − z) e um pouco mais fundo (+0,2/+0,2): abaixados, só a ponta do chapéu aparece. O Davi, atrás do toco, fica com o chapéu inteiro de fora.
const MATO_E = () => S('matoE', 'mato', -0.8, 3.6), MATO_D = () => S('matoD', 'mato', 1.8, 3.2);
const ESCONDE = () => [TOCO(), MATO_E(), MATO_D()];
// 20. a regra: cogumelo esperto se esconde (os dois cogumelos comuns fogem para a mata; a Lili pula)
C.push(cena('Na floresta, a regra era uma só: cogumelo esperto se esconde.', {
  cenario: FL, camera: CAM(0.6), momento: 'dia1', elementos: [...DIA1(), ...ESCONDE(), ...cogs([[-3.2, 2.4], [4.8, 2.2]])],
  acoes: [a(0.35, 'correr', { alvo: 'c0', para: -9, durF: 0.55 }), a(0.4, 'correr', { alvo: 'c1', para: 12, durF: 0.55 }), a(0.2, 'pular', { alvo: 'lili', altura: 0.25, durF: 0.12 })],
  saiDeCena: ['c0', 'c1'],
}));
// 21. todos somem atrás do toco e das moitas, menos o chapéu do Davi
const ATRAS = (o = {}) => [davi(1.2, 4.2, o.davi || {}), lili(0.1, 4.3, { pose: 'abaixado' }), pipo(2.6, 3.8, { pose: 'abaixado-tremendo' }), ...ESCONDE(), PEDRA()];
C.push(cena('Todo mundo sumiu atrás do toco. Menos o chapéu do Davi.', {
  cenario: FL, camera: PERTO(1.4, 1.9), momento: 'dia1', foco16: ['davi', 'lili', 'pipo'], elementos: ATRAS(),
  acoes: [a(0.3, 'pular', { alvo: 'davi', altura: 0.1, durF: 0.08 }), a(0.55, 'tremer', { intensidade: 0.08, durF: 0.1 }), a(0.6, 'emocao', { alvo: 'davi', icone: '...' })],
}));
// 22. tenta deitar o chapéu e rola toco abaixo (sai pela frente, para a esquerda, longe da Lili)
C.push(cena('Ele tentou deitar o chapéu. Rolou toco abaixo.', {
  cenario: FL, camera: CAM(1.4), momento: 'dia1', foco16: ['davi', 'lili', 'pipo'], elementos: ATRAS(),
  acoes: [a(0.1, 'trocar', { alvo: 'davi', estado: 'rolando' }), a(0.45, 'pular', { alvo: 'davi', para: { x: 1.4, z: 2.6 }, altura: 0.3, durF: 0.14 }), a(0.6, 'pular', { alvo: 'davi', para: { x: -2.6, z: 3.0 }, altura: 0.3, durF: 0.18 }),
    a(0.8, 'trocar', { alvo: 'davi', estado: 'caindo-lado', som: 'puf' }), a(0.84, 'emocao', { alvo: 'pipo', icone: '!' })],
}));
// depois do rolo: o Davi caído na frente, à esquerda; a Lili e o Pipo saem de trás das peças (cada um na sua coluna)
const DEPOIS_TOCO = (o = {}) => [davi(-2.6, 3.0, o.davi || {}), lili(-0.6, 3.4, o.lili || {}), pipo(1.0, 3.4, o.pipo || {}), ...ESCONDE(), PEDRA()];
// 23. a Lili sai de trás da moita batendo o pé
C.push(cena('"Com esse chapéu, você não esconde nem a sombra."', {
  cenario: FL, camera: CAM(1.6), momento: 'dia1',
  elementos: [davi(-2.6, 3.0, { pose: 'caido-lado' }), lili(0.1, 4.3, { pose: 'batendo-pe' }), pipo(2.6, 3.8, { pose: 'abaixado' }), ...ESCONDE(), PEDRA()],
  acoes: [a(0.02, 'pular', { alvo: 'lili', para: { x: -0.6, z: 3.4 }, altura: 0.3, durF: 0.15 }), a(0.12, 'falar', { alvo: 'lili', texto: 'Com esse chapéu, você não esconde nem a sombra.' }),
    a(0.2, 'pular', { alvo: 'pipo', para: { x: 1.0, z: 3.4 }, altura: 0.25, durF: 0.15 }), a(0.5, 'trocar', { alvo: 'davi', estado: 'parado' }),
    a(0.6, 'pular', { alvo: 'davi', altura: 0.2, durF: 0.12 }), a(0.8, 'pular', { alvo: 'lili', altura: 0.15, durF: 0.1 })],
}));
// 24. "Eu era humano!" — a Lili ri, o Pipo desmaia
C.push(cena('O Davi tentou explicar que era humano. A Lili riu. O Pipo desmaiou.', {
  cenario: FL, camera: CAM(1.6), momento: 'dia1', elementos: DEPOIS_TOCO(),
  acoes: [a(0.05, 'falar', { alvo: 'davi', texto: 'Eu era humano!' }), a(0.1, 'pular', { alvo: 'davi', altura: 0.3, durF: 0.15 }), a(0.3, 'pular', { alvo: 'davi', altura: 0.3, durF: 0.15 }), a(0.55, 'expressao', { alvo: 'lili', rosto: 'rindo', durF: 0.4 }), a(0.82, 'trocar', { alvo: 'pipo', estado: 'desmaiando', som: 'puf' })],
}));
// 25. a folha seca vira terra e broto (a Lili vai até a folha, na frente de todos)
C.push(cena('Ali, os cogumelos cuidavam da floresta: onde tinha folha morta, nascia planta nova.', {
  cenario: FL, camera: PERTO(-1.4, 1.5), momento: 'dia1', foco16: ['lili'],
  elementos: [...DEPOIS_TOCO({ pipo: { pose: 'desmaiado' } }), S('folha', 'folha-seca', -2.6, 1.4, { pose: 'seca' })],
  acoes: [a(0.05, 'andar', { alvo: 'lili', para: { x: -2.0, z: 1.8 }, durF: 0.35 }), a(0.45, 'trocar', { alvo: 'folha', estado: 'virando' }), a(0.47, 'expressao', { alvo: 'lili', rosto: 'feliz', durF: 0.35 }), a(0.85, 'emocao', { alvo: 'lili', icone: 'coracao' })],
}));
// 26. sol forte: o Pipo empurra a folha larga até o Davi
C.push(cena('O Pipo quase não falava. Mas dividiu a folha dele com o Davi.', {
  cenario: FL, camera: CAM(2.4), momento: 'tarde1', clima: 'calor',
  elementos: [davi(3.2, 3.2), pipo(0.2, 3.2), S('fg', 'folha-grande', 1.4, 3.7)],
  acoes: [a(0.1, 'andar', { alvo: 'pipo', para: 1.9, durF: 0.6 }), a(0.1, 'mover', { alvo: 'fg', para: 2.6, durF: 0.6 }), a(0.8, 'emocao', { alvo: 'davi', icone: 'coracao' })],
}));
// 27. os dois embaixo da mesma folha
C.push(cena('Foi o primeiro amigo que o Davi fez naquele mundo.', {
  cenario: FL, camera: PERTO(2.6, 1.7), momento: 'tarde1', clima: 'calor', elementos: [davi(3.2, 3.2), pipo(1.9, 3.2), S('fg', 'folha-grande', 2.6, 3.7)],
  acoes: [a(0.2, 'pular', { alvo: 'pipo', altura: 0.15, durF: 0.12 }), a(0.4, 'pular', { alvo: 'davi', altura: 0.15, durF: 0.12 })],
}));
// "dia seguinte" (28–36): o humano da rede na borda (x 7–9, z 5.4); os três atrás da moita (x 0–3)
const MOITA = () => S('moita', 'mato', 1.2, 2.2);
const DIA2 = (o = {}) => [davi(1.6, 3.0, o.davi || {}), lili(0.4, 3.0, o.lili || {}), pipo(2.8, 3.6, o.pipo || {}), MOITA(), ...(o.sem ? [] : [P('cacador', 'cavaleiro', o.hx ?? 7.6, 5.4, o.cacador || {}), REDE('cacador', 'vazia')])];
// 28. ao longe, um humano com rede
C.push(cena('No dia seguinte, alguém veio da borda da floresta.', {
  cenario: FL, camera: CAM(3.6), momento: 'dia2', salto: true, elementos: DIA2({ hx: 11 }),
  acoes: [a(0, 'andar', { alvo: 'cacador', para: 7.6, durF: 0.7 }), a(0.6, 'emocao', { alvo: 'lili', icone: '!' }), a(0.7, 'trocar', { alvo: 'pipo', estado: 'abaixado-tremendo' }), a(0.72, 'trocar', { alvo: 'lili', estado: 'abaixado' })],
}));
// 29. "Humano. Com rede."
C.push(cena('"Humano. Com rede", sussurrou a Lili.', {
  cenario: FL, camera: CAM(2.4), momento: 'dia2', elementos: DIA2({ lili: { pose: 'abaixado' }, pipo: { pose: 'abaixado-tremendo' } }),
  acoes: [a(0.05, 'falar', { alvo: 'lili', texto: 'Humano. Com rede.' }), a(0.2, 'andar', { alvo: 'cacador', para: 6.8, durF: 0.6 })],
}));
// 30. o Pipo estala uma folha; o humano vira a cabeça
C.push(cena('O Pipo tremeu tanto que estalou uma folha.', {
  cenario: FL, camera: CAM(3.2), momento: 'dia2', elementos: DIA2({ lili: { pose: 'abaixado' }, pipo: { pose: 'abaixado-tremendo' }, hx: 6.8 }),
  acoes: [a(0.6, 'som', { som: 'papel' }), a(0.62, 'tremer', { intensidade: 0.1, durF: 0.08 }), a(0.75, 'emocao', { alvo: 'cacador', icone: '?' })],
}));
// 31. o Davi pula na frente do Pipo
C.push(cena('O Davi pulou na frente dele. Sem pensar. Igual a antes.', {
  cenario: FL, camera: CAM(3.0), momento: 'dia2', elementos: DIA2({ lili: { pose: 'abaixado' }, pipo: { pose: 'abaixado-tremendo' }, hx: 6.8 }),
  acoes: [a(0.05, 'pular', { alvo: 'davi', para: 3.4, altura: 0.4, durF: 0.2 }), a(0.4, 'andar', { alvo: 'cacador', para: 6.2, durF: 0.4 })],
}));
// 32. um passarinho voa da moita e o humano vai atrás
C.push(cena('Um passarinho voou da moita. E o humano foi atrás dele.', {
  cenario: FL, camera: CAM(3.4), momento: 'dia2', elementos: [...DIA2({ lili: { pose: 'abaixado' }, pipo: { pose: 'abaixado-tremendo' }, hx: 6.2 }), S('pas', 'passarinho', 4.4, 4.0, { pose: 'parado' })],
  acoes: [a(0.05, 'trocar', { alvo: 'pas', estado: 'voando' }), a(0.05, 'mover', { alvo: 'pas', para: [12, 2.4], durF: 0.6 }), a(0.1, 'emocao', { alvo: 'davi', icone: 'gota' }), a(0.4, 'andar', { alvo: 'cacador', para: 12, durF: 0.6 })],
  saiDeCena: ['cacador', 'r-cacador'],
}));
C[C.length - 1].elementos.find((e) => e.id === 'davi').x = 3.4;
// 33. o espirro de nervoso: pozinho azul, o mosquito cai dormindo
const SEM_H = (o) => DIA2({ ...o, sem: true });
C.push(cena('O Davi espirrou de nervoso. Só que agora saiu um pozinho azul.', {
  cenario: FL, camera: PERTO(3.4, 1.6), momento: 'dia2', elementos: [...SEM_H({ davi: {} }).map((e) => (e.id === 'davi' ? davi(3.4, 3.0) : e)), S('mos', 'mosquito', 4.2, 3.0, { y: 1.0, pose: 'voando' })],
  acoes: [a(0.05, 'espirrar', { alvo: 'davi', duracao: 1, inspira: 0.6 }), a(0.4, 'esporos', { alvo: 'davi', cor: 'azul', tamanho: 'pequeno' }),
    a(0.55, 'trocar', { alvo: 'mos', estado: 'dormindo' }), a(0.56, 'mover', { alvo: 'mos', para: [4.2, 0], durF: 0.2 })],
}));
// 34. ninguém prestou atenção no mosquito
C.push(cena('Ninguém prestou atenção no mosquito que caiu dormindo.', {
  cenario: FL, camera: CAM(2.6), momento: 'dia2', elementos: [davi(3.4, 3.0), lili(0.4, 3.0), pipo(2.8, 3.6), MOITA(), S('mos', 'mosquito', 4.2, 3.0, { pose: 'dormindo' })],
  acoes: [a(0.1, 'andar', { alvo: 'lili', para: 1.2, durF: 0.4 }), a(0.2, 'emocao', { alvo: 'davi', icone: '...' }), a(0.5, 'emocao', { alvo: 'pipo', icone: '?' }), a(0.7, 'emocao', { alvo: 'mos', icone: 'zzz' })],
}));
// 35. "Herói morre cedo"
C.push(cena('"Herói morre cedo", disse a Lili.', {
  cenario: FL, camera: CAM(2.4), momento: 'dia2', elementos: [davi(3.4, 3.0), lili(1.2, 3.0, { pose: 'batendo-pe' }), pipo(2.8, 3.6), MOITA(), S('mos', 'mosquito', 4.2, 3.0, { pose: 'dormindo' })],
  acoes: [a(0.05, 'falar', { alvo: 'lili', texto: 'Herói morre cedo.' }), a(0.3, 'pular', { alvo: 'lili', altura: 0.15, durF: 0.1 }), a(0.7, 'andar', { alvo: 'pipo', para: 2.4, durF: 0.25 })],
}));
// 36. o Davi sorri; o chapéu cresce um pouquinho (magia discreta)
C.push(cena('O Davi só sorriu. E ninguém viu o chapéu dele crescer um pouquinho.', {
  cenario: FL, camera: PERTO(3.4, 1.7), momento: 'dia2', elementos: [davi(3.4, 3.0), lili(1.2, 3.0), pipo(2.8, 3.6), MOITA(), S('mos', 'mosquito', 4.2, 3.0, { pose: 'dormindo' })],
  acoes: [a(0.05, 'pular', { alvo: 'davi', altura: 0.15, durF: 0.12 }), a(0.6, 'magia', { alvo: 'davi' }), a(0.62, 'som', { som: 'magia' })],
}));

// ===================================================================== ATO 3 — A VILA DOS HUMANOS
const VL = 'vila-medieval';
const VCAM = (x) => ({ x, z: 2.2, y: 2.6 });
const B = (x, z, ex = {}) => P('beto', 'beto', x, z, ex);
// 37. a vila (gente andando)
C.push(cena('Do outro lado da floresta ficava a vila dos humanos.', {
  cenario: VL, camera: VCAM(-1), elementos: [P('v1', 'mago', -8, 4.6, F), P('v2', 'camponesa', 6, 3.4, F), P('v3', 'ferreiro', 4.1, 5.0, F)],
  acoes: [a(0, 'andar', { alvo: 'v1', para: -2, durF: 1 }), a(0, 'andar', { alvo: 'v2', para: 1, durF: 1 }), a(0.4, 'emocao', { alvo: 'v3', icone: 'nota' })],
}));
// 38. heróis saindo com espada e rede
C.push(cena('E todo herói da vila começava igual.', {
  cenario: VL, camera: VCAM(-1), elementos: [P('h4', 'heroi-aventureiro', -8, 2.6, F), ESPADA('h4'), REDE('h4'), P('h5', 'heroi-aventureira', -9.6, 3.4, F), ESPADA('h5'), REDE('h5')],
  acoes: [a(0, 'andar', { alvo: 'h4', para: 3, durF: 1 }), a(0.05, 'andar', { alvo: 'h5', para: 1.4, durF: 0.95 }), a(0.5, 'emocao', { alvo: 'h4', icone: 'nota' })],
}));
// 39. close na rede: o golpe e a rede
C.push(cena('Uma espada, uma rede e uma missão: capturar cogumelos.', {
  cenario: VL, camera: { x: 0.2, z: 2.2, y: 2.0, zoom: 2 }, elementos: [P('h4', 'heroi-aventureiro', 0, 3, F), ESPADA('h4'), REDE('h4')],
  acoes: [a(0.15, 'golpe', { alvo: 'h4', direcao: 'direita' }), a(0.55, 'trocar', { alvo: 'r-h4', estado: 'comum', som: 'item' })],
}));
// a guilda na rua (40–49): os três heróis com nome e o Beto, na frente da taverna (x -5.4)
// (à direita do feno, x -7.6, e à esquerda do poço, x 1.4; cada um na sua coluna da tela: -7.8 / -6.0 / -4.0 / -2.0)
const GUILDA = (o = {}) => [P('brutos', 'heroi-brutos', -4.8, 3.0), ESPADA('brutos'), P('tina', 'heroi-tina', -2.6, 3.4), ESPADA('tina'), P('denis', 'heroi-denis', o.dnx ?? -1.0, 3.0), ESPADA('denis'),
  ...(o.beto === false ? [] : [B(o.bx ?? 1.4, 3.4, o.b || {}), REDEB(o.rede || 'ombro')])];
// 40. XP: a Tina contando moedas
C.push(cena('Cada cogumelo capturado valia XP. E XP deixava o herói mais forte.', {
  cenario: VL, camera: VCAM(-5.6), momento: 'guilda', elementos: GUILDA({ beto: false }),
  acoes: [a(0.1, 'pular', { alvo: 'tina', altura: 0.2, durF: 0.12 }), a(0.12, 'som', { som: 'moeda' }), a(0.15, 'flash', { intensidade: 0.25, cor: '#f0d060' }), a(0.5, 'emocao', { alvo: 'tina', icone: 'coracao' }), a(0.7, 'pular', { alvo: 'brutos', altura: 0.25, durF: 0.15 })],
}));
// 41. Brutos se gabando
C.push(cena('O Brutos dizia que já tinha capturado trezentos.', {
  cenario: VL, camera: PERTO(-6.8, 2.0), momento: 'guilda', elementos: GUILDA({ beto: false }),
  acoes: [a(0.05, 'golpe', { alvo: 'brutos', direcao: 'direita' }), a(0.4, 'falar', { alvo: 'brutos', texto: 'Trezentos!' })],
}));
// 42. a Tina rindo dele
C.push(cena('A Tina dizia que eram trinta. E que dez eram pedras.', {
  cenario: VL, camera: VCAM(-5.6), momento: 'guilda', elementos: GUILDA({ beto: false }),
  acoes: [a(0.6, 'pular', { alvo: 'tina', altura: 0.2, durF: 0.12 }), a(0.85, 'emocao', { alvo: 'brutos', icone: 'raiva' })],
}));
// 43. o Beto entra correndo com a rede furada
C.push(cena('E aí tinha o Beto.', {
  cenario: VL, camera: VCAM(-3.8), momento: 'guilda', elementos: GUILDA({ bx: 5.2 }),
  acoes: [a(0, 'correr', { alvo: 'beto', para: 1.4, durF: 0.8 }), a(0.85, 'emocao', { alvo: 'tina', icone: '...' })],
}));
// 44. o Beto parado, todos olhando
C.push(cena('O Beto queria ser herói desde os seis anos.', {
  cenario: VL, camera: VCAM(-3.8), momento: 'guilda', elementos: GUILDA(),
  acoes: [a(0.1, 'pular', { alvo: 'beto', altura: 0.3, durF: 0.15 }), a(0.4, 'trocar', { alvo: 'rb', estado: 'parado' }), a(0.6, 'emocao', { alvo: 'beto', icone: 'coracao' })],
}));
// 45. close na rede furada; um pombo atravessa o buraco
C.push(cena('Não tinha espada. Só uma rede com um buraco no meio.', {
  cenario: VL, camera: PERTO(-1.4, 2.4), momento: 'guilda', elementos: [...GUILDA({ rede: 'parado' }), S('pombo', 'pombo-rua', -1.6, 3.4, { y: 1.4, pose: 'voando' })],
  acoes: [a(0.55, 'mover', { alvo: 'pombo', para: [4.4, 1.4], durF: 0.3 }), a(0.7, 'emocao', { alvo: 'beto', icone: '...' })],
}));
// 46. o Beto dá migalhas ao pombo
C.push(cena('E o único bicho que ele já tinha pegado, ele soltou para dar pão.', {
  cenario: VL, camera: PERTO(-1.2, 2.2), momento: 'guilda', elementos: [...GUILDA({ rede: 'parado' }), S('pombo', 'pombo-rua', 2.6, 3.0, { pose: 'parado' })],
  acoes: [a(0.3, 'expressao', { alvo: 'beto', rosto: 'feliz', durF: 0.6 }), a(0.5, 'pular', { alvo: 'pombo', altura: 0.15, durF: 0.1 })],
}));
// 47. os heróis riem do Beto
C.push(cena('Zero de XP. Na guilda, ele era a piada da semana. Todas as semanas.', {
  cenario: VL, camera: VCAM(-4.2), momento: 'guilda', elementos: GUILDA({ rede: 'parado' }),
  acoes: [a(0.25, 'expressao', { alvo: 'brutos', rosto: 'rindo', durF: 0.7 }), a(0.3, 'expressao', { alvo: 'tina', rosto: 'rindo', durF: 0.65 }), a(0.4, 'pular', { alvo: 'brutos', altura: 0.2, durF: 0.12 }),
    a(0.6, 'expressao', { alvo: 'beto', rosto: 'envergonhado', durF: 0.4 })],
}));
// 48. o Dênis avisa: até domingo
C.push(cena('E o Dênis avisou: "Se não trouxer um cogumelo até domingo, está fora."', {
  cenario: VL, camera: VCAM(-2.8), momento: 'guilda', elementos: GUILDA({ rede: 'parado' }),
  acoes: [a(0.05, 'andar', { alvo: 'denis', para: -0.4, durF: 0.25 }), a(0.3, 'falar', { alvo: 'denis', texto: 'Um cogumelo até domingo. Ou está fora.' }), a(0.75, 'emocao', { alvo: 'beto', icone: 'gota' })],
}));
// 49. o Beto aperta a rede
C.push(cena('Era a última chance dele.', {
  cenario: VL, camera: PERTO(-1.8, 2.2), momento: 'guilda', elementos: GUILDA({ rede: 'parado', dnx: -0.4 }),
  acoes: [a(0.2, 'expressao', { alvo: 'beto', rosto: 'triste', durF: 0.75 }), a(0.4, 'trocar', { alvo: 'rb', estado: 'ombro' })],
}));
// taverna da guilda, à noite (50–56)
const TV = 'taverna-guilda';
// (o encapuzado no meio do fundo; os heróis cada um na sua coluna da tela, à direita do quadro de missões — coluna -7.4 — e longe da borda de baixo)
const SALAO = (o = {}) => [P('brutos', 'heroi-brutos', -4.0, 1.4), P('tina', 'heroi-tina', -0.4, 0.8), P('denis', 'heroi-denis', 2.0, 1.2), B(4.0, 1.2, o.b || {}),
  P('enc', 'encapuzado', o.ex ?? -0.6, o.ez ?? 2.6, o.enc || {})];
// 50. o encapuzado entra; todos se calam
C.push(cena('Naquela noite, um encapuzado entrou na taverna.', {
  cenario: TV, camera: SALA(0), momento: 'taverna', salto: true, elementos: SALAO({ ex: 8.6, ez: 2.4 }),
  acoes: [a(0, 'andar', { alvo: 'enc', para: { x: -0.6, z: 2.6 }, durF: 0.7 }), a(0.75, 'emocao', { alvo: 'brutos', icone: '...' }), a(0.8, 'emocao', { alvo: 'beto', icone: '!' })],
}));
// 51. aponta o pergaminho; ele abre cobrindo a tela
const HIST = (pose = 'monstro', oculto = false) => S('historia', 'pergaminho-historia', 0, 0, { tela: true, escurecer: 0.7, pose, ...(oculto ? { oculto: true } : {}) });
C.push(cena('E mostrou a história que todo herói aprende.', {
  cenario: TV, camera: SALA(0), momento: 'taverna', elementos: [...SALAO({ enc: { pose: 'apontar' } }), HIST('monstro', true)],
  acoes: [a(0.05, 'trocar', { alvo: 'pergaminho', estado: 'aceso' }), a(0.45, 'aparecer', { alvo: 'historia', som: 'papel' })],
}));
// 52. o pergaminho: os olhos do monstro acendem
C.push(cena('"Se um cogumelo crescer, ele vira monstro e devora a vila."', {
  cenario: TV, camera: SALA(0), momento: 'taverna', elementos: [...SALAO({ enc: { pose: 'falando' } }), HIST('monstro')],
  acoes: [a(0.55, 'trocar', { alvo: 'historia', estado: 'aceso', som: 'suspense' }), a(0.6, 'tremer', { intensidade: 0.15, durF: 0.1 })],
}));
// 53. o quadro troca para X2
C.push(cena('"Por isso, esta semana, a guilda paga o dobro."', {
  cenario: TV, camera: SALA(-3.0), momento: 'taverna', elementos: SALAO({ enc: { pose: 'apontar' } }),
  acoes: [a(0.6, 'trocar', { alvo: 'quadro', estado: 'dobro', som: 'sucesso' }), a(0.62, 'flash', { intensidade: 0.3 })],
}));
// 54. a taverna comemora
C.push(cena('A taverna inteira comemorou.', {
  cenario: TV, camera: SALA(-1.4), momento: 'taverna', elementos: SALAO(),
  acoes: [a(0.05, 'pular', { alvo: 'brutos', altura: 0.4, durF: 0.2 }), a(0.12, 'pular', { alvo: 'tina', altura: 0.4, durF: 0.2 }), a(0.2, 'pular', { alvo: 'denis', altura: 0.3, durF: 0.2 }), a(0.05, 'som', { som: 'sucesso' })],
}));
// 55. o Beto olha o X2, pensativo
C.push(cena('Ninguém perguntou por que o dobro.', {
  cenario: TV, camera: SALA(2.4), momento: 'taverna', elementos: SALAO(),
  acoes: [a(0.1, 'pular', { alvo: 'brutos', altura: 0.3, durF: 0.2 }), a(0.3, 'expressao', { alvo: 'beto', rosto: 'pensativo', durF: 0.65 })],
}));
// 56. embaixo do capuz, olhos verdes
C.push(cena('E o encapuzado sorriu.', {
  cenario: TV, camera: SALA(-0.6), momento: 'taverna', elementos: SALAO(),
  acoes: [a(0.2, 'trocar', { alvo: 'enc', estado: 'olhos', som: 'suspense' }), a(0.22, 'flash', { intensidade: 0.25, cor: '#7af0a0' })],
}));

// ===================================================================== ATO 4 — ATÉ QUE (a caçada; momento "caca" até o fim do ato 8)
// clareira da caçada (57–89). O Davi, a Lili e o Pipo à esquerda; cogumelos espalhados (os que vão ser pegos à direita, perto dos heróis).
// Os heróis entram pela direita e param numa FILEIRA no fundo (z 5.2, um a cada 2 de x = colunas da tela separadas); para pegar, cada um
// ANDA até o seu cogumelo ("para": { x, z }) e só então golpeia. O Beto fica sozinho, na frente (z 0.2), longe do grupo.
const COGS = [[8.6, 1.4], [-1.4, 4.4], [-0.6, 1.6], [4.6, 2.6], [11.0, 4.0], [1.0, 4.6], [12.6, 2.6], [6.0, 3.2]];
const CLAREIRA = (o = {}) => [davi(o.dx ?? 0.4, o.dz ?? 3.0, o.davi || {}), lili(o.lx ?? 2.4, o.lz ?? 2.2, o.lili || {}), pipo(o.px ?? 3.0, 4.0, o.pipo || {}), PEDRA(),
  ...cogs(o.cogs ?? COGS, o.cog || {})];
const FILA_H = { denis: [4.0, 5.2], brutos: [6.0, 5.2], tina: [8.0, 5.2], h4: [10.0, 5.2], h5: [12.0, 5.2], h6: [14.0, 5.2] };
// cada herói → [cogumelo, onde para para pegar (AO LADO dele, à direita, na mesma faixa: o golpe vai para a esquerda), cor da rede cheia]
const ALVO = { h4: ['c3', 6.0, 2.6, 'comum'], tina: ['c7', 7.4, 3.2, 'roxo'], h5: ['c4', 12.4, 4.0, 'roxo'], brutos: ['c0', 10.0, 1.4, 'comum'], h6: ['c6', 14.0, 2.6, 'comum'], denis: ['c5', 2.4, 4.6, 'verde', 0.4] };
const DEPOIS_PEGA = Object.fromEntries(Object.entries(ALVO).map(([h, [, x, z]]) => [h, [x, z]]));
// heróis com espada e rede; pos = { id: [x, z] }, redes = { id: estado }
const HERS = (pos, redes = {}) => HEROIS.flatMap(([id, sp]) => [P(id, sp, pos[id][0], pos[id][1], id.startsWith('h') ? F : {}), ESPADA(id), REDE(id, redes[id] ?? 'vazia')]);
const B0 = () => [B(5.4, 0.2), REDEB('parado')];
// 57. a floresta quieta demais
C.push(cena('Até que, numa manhã de sol, a floresta ficou quieta demais.', {
  cenario: FL, camera: CAM(0.4), momento: 'caca', salto: true, elementos: CLAREIRA(),
  acoes: [a(0, 'andar', { alvo: 'c2', para: -1.4, durF: 0.5 }), a(0.1, 'pular', { alvo: 'c5', altura: 0.2, durF: 0.12 }), a(0.7, 'emocao', { alvo: 'davi', icone: '?' })],
}));
C[C.length - 1].elementos.find((e) => e.id === 'c2').x = -0.6;
const COGS57 = COGS.map(([x, z], k) => (k === 2 ? [-1.4, z] : [x, z]));
// 58. os passarinhos param
C.push(cena('Os passarinhos pararam de cantar.', {
  cenario: FL, camera: PERTO(2.0, 1.6), momento: 'caca', foco16: ['davi', 'lili'], elementos: [...CLAREIRA({ cogs: COGS57 }), S('pas', 'passarinho', 3.4, 1.4, { pose: 'parado' })],
  acoes: [a(0.1, 'trocar', { alvo: 'pas', estado: 'voando' }), a(0.1, 'mover', { alvo: 'pas', para: [8, 3], durF: 0.5 }), a(0.5, 'emocao', { alvo: 'lili', icone: '!' })],
  saiDeCena: ['pas'],
}));
// 59. os seis heróis entram pela direita, na mesma faixa (quem sai na frente chega na frente)
C.push(cena('E vieram seis heróis de uma vez.', {
  cenario: FL, camera: { ...CAM(4.6, 2.6), travado: true }, momento: 'caca', elementos: [...CLAREIRA({ cogs: COGS57 }), ...HERS(Object.fromEntries(HEROIS.map(([id]) => [id, [FILA_H[id][0] + 9, 5.2]])))],
  acoes: [...HEROIS.map(([id], k) => a(k * 0.03, 'andar', { alvo: id, para: FILA_H[id][0], durF: 0.7 })), a(0.6, 'tremer', { intensidade: 0.2, durF: 0.1 })],
}));
const CACA = (o = {}) => [...CLAREIRA({ cogs: COGS57, ...o }), ...HERS(o.pos || FILA_H, o.redes || {})].filter((e) => !(o.sem || []).includes(e.id));
// 60. sete, contando o Beto (ele chega correndo pela frente e tropeça)
C.push(cena('Sete, contando o Beto.', {
  cenario: FL, camera: CAM(7.0), momento: 'caca', elementos: [...CACA(), B(16, 0.2), REDEB('ombro')],
  acoes: [a(0, 'correr', { alvo: 'beto', para: 5.4, durF: 0.6 }), a(0.65, 'pular', { alvo: 'beto', altura: 0.15, durF: 0.12 }), a(0.7, 'som', { som: 'aterrissar' })],
}));
// 61. "Todo mundo abaixado!"
C.push(cena('"Todo mundo abaixado!", sussurrou a Lili.', {
  cenario: FL, camera: CAM(1.6), momento: 'caca', elementos: [...CACA(), ...B0()],
  acoes: [a(0.05, 'falar', { alvo: 'lili', texto: 'Todo mundo abaixado!' }), a(0.3, 'trocar', { alvo: 'lili', estado: 'abaixado' }), a(0.35, 'trocar', { alvo: 'pipo', estado: 'abaixado-tremendo' }),
    ...COGS.map((_, k) => a(0.4 + k * 0.05, 'trocar', { alvo: 'c' + k, estado: 'abaixado' }))],
}));
const ABAIXADOS = { lili: { pose: 'abaixado' }, pipo: { pose: 'abaixado-tremendo' }, cog: { pose: 'abaixado' } };
// 62. todos abaixados; o chapéu do Davi no meio
C.push(cena('Todo mundo se abaixou.', {
  cenario: FL, camera: PERTO(0.6, 1.7), momento: 'caca', foco16: ['davi', 'lili', 'pipo'], elementos: [...CACA(ABAIXADOS), ...B0()],
  acoes: [a(0.4, 'tremer', { intensidade: 0.05, durF: 0.1 }), a(0.5, 'emocao', { alvo: 'davi', icone: '...' })],
}));
// 63. "Menos um chapéu": o Dênis aponta (pulo + "!"), os heróis viram
C.push(cena('Menos um chapéu.', {
  cenario: FL, camera: CAM(3.2), momento: 'caca', elementos: [...CACA(ABAIXADOS), ...B0()],
  acoes: [a(0.1, 'emocao', { alvo: 'denis', icone: '!' }), a(0.15, 'pular', { alvo: 'denis', altura: 0.2, durF: 0.12 }), a(0.3, 'emocao', { alvo: 'brutos', icone: '!' }), a(0.4, 'virar', { alvo: 'tina', direcao: 'esquerda' })],
}));

// ===================================================================== ATO 5 — A ESCALADA
// o herói anda até o lado do cogumelo (à direita, mesma faixa, 1,4 de distância) e joga a rede: ela gira por cima da cabeça, cobre o cogumelo, fecha e volta cheia (rede-heroi "pegar-<cor>")
// da fila, desce primeiro na profundidade (a própria coluna) e depois vai de lado até o alvo: ninguém atravessa a fila
const PEGA = (h, f, ir = 0.14, alvo = ALVO[h], daFila = alvo === ALVO[h]) => [...(daFila ? [a(f, 'andar', { alvo: h, para: { x: FILA_H[h][0], z: alvo[2] }, durF: ir / 2 })] : []), a(daFila ? f + ir / 2 : f, 'andar', { alvo: h, para: { x: alvo[1], z: alvo[2] }, durF: daFila ? ir / 2 : ir }), a(f + ir, 'virar', { alvo: h, direcao: 'esquerda' }), a(f + ir + 0.01, 'trocar', { alvo: 'r-' + h, estado: 'pegar-' + alvo[3], som: 'pulo' }),
  a(f + ir + 0.01, 'trocar', { alvo: alvo[0], estado: 'tremendo', som: null }), a(f + ir + 0.09, 'sumir', { alvo: alvo[0], som: 'item' })];   // a rede gira, cobre o cogumelo, fecha e volta cheia
const POS64 = { ...FILA_H, h4: DEPOIS_PEGA.h4 };
// 64. o primeiro: o h4 desce até o cogumelo perto da pedra
C.push(cena('Primeiro, foi um cogumelo perto da pedra.', {
  cenario: FL, camera: CAM(5.6), momento: 'caca', elementos: [...CACA(ABAIXADOS), ...B0()],
  acoes: PEGA('h4', 0.1, 0.35),
  saiDeCena: ['c3'],
}));
// 65. três, oito: cada um vai até o seu e as redes enchem
const PEGOS = ['c3', 'c7', 'c4', 'c0', 'c6', 'c5'];
C.push(cena('Depois três. Depois oito.', {
  cenario: FL, camera: CAM(5.4), momento: 'caca', elementos: [...CACA({ ...ABAIXADOS, pos: POS64, redes: { h4: 'comum' }, sem: ['c3'] }), ...B0()],
  acoes: [...PEGA('tina', 0.02, 0.12), ...PEGA('h5', 0.16, 0.1), ...PEGA('brutos', 0.3, 0.14), ...PEGA('h6', 0.46, 0.12), ...PEGA('denis', 0.62, 0.14), a(0.1, 'tremer', { intensidade: 0.1, durF: 0.08 })],
  saiDeCena: ['c7', 'c4', 'c0', 'c6', 'c5'],
}));
const CHEIAS = Object.fromEntries(Object.entries(ALVO).map(([h, v]) => [h, v[3]]));
const CACA2 = (o = {}) => CACA({ ...ABAIXADOS, ...o, pos: { ...DEPOIS_PEGA, ...(o.pos || {}) }, redes: { ...CHEIAS, ...(o.redes || {}) }, sem: [...PEGOS, ...(o.sem || [])] });
// 66. a Tina contando alto
C.push(cena('"Doze de XP! Treze! Catorze!"', {
  cenario: FL, camera: PERTO(6.4, 1.9), momento: 'caca', foco16: ['tina'], elementos: [...CACA2(), ...B0()],
  acoes: [a(0.05, 'falar', { alvo: 'tina', texto: 'Doze! Treze! Catorze!' }), a(0.2, 'pular', { alvo: 'tina', altura: 0.25, durF: 0.12 }), a(0.25, 'som', { som: 'moeda' })],
}));
// 67. o Beto corre atrás do menorzinho (os dois pela frente, para a direita)
C.push(cena('O Beto correu atrás do menorzinho.', {
  cenario: FL, camera: CAM(9.0), momento: 'caca', foco16: ['beto', 'menor'], elementos: [...CACA2(), B(5.4, 0.2), REDEB('parado'), P('menor', 'cogumelinho', 7.4, 0.2)],
  acoes: [a(0, 'correr', { alvo: 'menor', para: 15.4, durF: 0.9 }), a(0.1, 'correr', { alvo: 'beto', para: 13.4, durF: 0.8 })],
}));
// 68. pegou! (a rede desce; pula de alegria)
C.push(cena('E, pela primeira vez na vida, pegou um.', {
  cenario: FL, camera: PERTO(13.4, 1.9), momento: 'caca', foco16: ['beto', 'menor'], elementos: [...CACA2(), B(13.4, 0.2), REDEB('parado'), P('menor', 'cogumelinho', 15.4, 0.2)],
  acoes: [a(0.2, 'trocar', { alvo: 'rb', estado: 'golpe' }), a(0.29, 'sumir', { alvo: 'menor', som: null, durF: 0.04 }), a(0.335, 'trocar', { alvo: 'rb', estado: 'pegou', som: 'item' }),
    a(0.6, 'pular', { alvo: 'beto', altura: 0.4, durF: 0.2 }), a(0.6, 'expressao', { alvo: 'beto', rosto: 'rindo', durF: 0.35 })],
}));
// 69. ele escorrega pelo buraco da rede
C.push(cena('E o cogumelo escorregou pelo buraco da rede.', {
  cenario: FL, camera: PERTO(13.4, 1.9), momento: 'caca', foco16: ['beto'], elementos: [...CACA2(), B(13.4, 0.2), REDEB('pegou'), P('menor', 'cogumelinho', 15.4, 0.2, { oculto: true })],
  acoes: [a(0.2, 'trocar', { alvo: 'rb', estado: 'escapa' }), a(0.55, 'aparecer', { alvo: 'menor', som: 'puf' }), a(0.6, 'correr', { alvo: 'menor', para: 19, durF: 0.4 }),
    a(0.5, 'emocao', { alvo: 'beto', icone: '!' })],
  saiDeCena: ['menor'],
}));
// 70. o Beto vai atrás, floresta adentro
C.push(cena('O Beto foi atrás. Floresta adentro.', {
  cenario: FL, camera: CAM(10.6), momento: 'caca', foco16: ['beto', 'tina'], elementos: [...CACA2(), B(13.4, 0.2), REDEB('parado')],
  acoes: [a(0.05, 'correr', { alvo: 'beto', para: 20, durF: 0.8 }), a(0.1, 'emocao', { alvo: 'tina', icone: '?' })],
  saiDeCena: ['beto', 'rb'],
}));
// 71–72: longe dali (outro lugar da mata: momento próprio)
const FUNDO = (o = {}) => [S('toco2', 'toco-musgo', 1.2, 4.0), ...(o.abraco ? [P('irmaos', 'cogumelinhos-abraco', 0.8, 3.4, { pose: o.abraco })] : []), ...(o.beto ? [B(o.bx ?? 4.0, 3.2, o.b || {}), REDEB(o.rede || 'parado')] : [])];
C.push(cena('Lá no fundo, o menorzinho achou os irmãos. Os três se abraçaram, tremendo.', {
  cenario: FL, camera: PERTO(1.0, 1.6), momento: 'fundo',
  elementos: [P('menor', 'cogumelinho', 4.0, 2.9), P('irmao1', 'cogumelinho-roxo', 0.4, 3.4), P('irmao2', 'cogumelinho-verde', 1.4, 3.4), S('toco2', 'toco-musgo', 1.2, 4.0),
    P('irmaos', 'cogumelinhos-abraco', 0.9, 3.4, { oculto: true })],
  acoes: [a(0, 'correr', { alvo: 'menor', para: 1.9, durF: 0.4 }), a(0.5, 'sumir', { alvo: 'menor', som: null }), a(0.5, 'sumir', { alvo: 'irmao1', som: null }), a(0.5, 'sumir', { alvo: 'irmao2', som: null }),
    a(0.5, 'aparecer', { alvo: 'irmaos', som: null }), a(0.52, 'trocar', { alvo: 'irmaos', estado: 'tremendo' })],
  saiDeCena: ['menor', 'irmao1', 'irmao2'],
}));
C.push(cena('O Beto levantou a rede. E ela não desceu.', {
  cenario: FL, camera: CAM(2.4, 2.4), momento: 'fundo', elementos: FUNDO({ abraco: 'tremendo', beto: true, bx: 6 }),
  acoes: [a(0, 'andar', { alvo: 'beto', para: 2.6, durF: 0.4 }), a(0.45, 'trocar', { alvo: 'rb', estado: 'chapeu' }), a(0.75, 'expressao', { alvo: 'beto', rosto: 'triste', durF: 0.25 })],
}));
// 73. em volta, os cogumelos correm (de volta à caçada); o Brutos vai até a pedra (passa por trás da Tina)
C.push(cena('Em volta, os cogumelos corriam para todo lado.', {
  cenario: FL, camera: CAM(1.0), momento: 'caca', elementos: CACA2({ cog: {} }),
  acoes: [a(0, 'correr', { alvo: 'c1', para: -8, durF: 0.7 }), a(0.05, 'correr', { alvo: 'c2', para: -8, durF: 0.7 }),
    a(0.15, 'andar', { alvo: 'brutos', para: { x: 9.0, z: 4.6 }, durF: 0.3 }), a(0.5, 'andar', { alvo: 'brutos', para: { x: 4.0, z: 4.6 }, durF: 0.35 })],
  saiDeCena: ['c1', 'c2'],
}));
const SEMC = ['c1', 'c2'];
const BRP = [4.4, 4.0];   // o Brutos ao lado do Pipo (à direita, na mesma faixa)
// 74. o Davi também. Bem devagar
C.push(cena('O Davi também. Bem devagar.', {
  cenario: FL, camera: PERTO(0.6, 1.6), momento: 'caca', foco16: ['davi'], elementos: CACA2({ sem: SEMC, pos: { brutos: BRP } }),
  acoes: [a(0, 'correr', { alvo: 'davi', para: 1.4, durF: 0.95 })],
}));
// 75. o Brutos acha o Pipo atrás da pedra
C.push(cena('Até que o Brutos achou o Pipo atrás da pedra.', {
  cenario: FL, camera: CAM(3.6), momento: 'caca', foco16: ['brutos', 'pipo', 'davi'], elementos: CACA2({ sem: SEMC, pos: { brutos: BRP }, dx: 1.4 }),
  acoes: [a(0.1, 'pular', { alvo: 'brutos', altura: 0.2, durF: 0.12 }), a(0.3, 'emocao', { alvo: 'brutos', icone: '!' }), a(0.65, 'emocao', { alvo: 'pipo', icone: '!' })],
}));
// 76. o Davi entra na frente (fica entre o Pipo e o Brutos, na frente dos dois)
C.push(cena('O Davi entrou na frente. De novo.', {
  cenario: FL, camera: CAM(3.0), momento: 'caca', foco16: ['brutos', 'pipo', 'davi'], elementos: CACA2({ sem: SEMC, pos: { brutos: BRP }, dx: 1.4 }),
  acoes: [a(0.05, 'pular', { alvo: 'davi', para: 2.4, altura: 0.4, durF: 0.3 })],
}));
// 77. o Brutos passa por cima dele e leva o Pipo (rede roxa)
C.push(cena('O Brutos só passou por cima dele e levou o Pipo.', {
  cenario: FL, camera: CAM(3.0), momento: 'caca', foco16: ['brutos', 'pipo', 'davi'], elementos: CACA2({ sem: SEMC, pos: { brutos: BRP }, redes: { brutos: 'vazia' }, dx: 2.4 }),
  acoes: [a(0.2, 'trocar', { alvo: 'davi', estado: 'caindo-lado', som: 'dano' }), ...PEGA('brutos', 0.4, 0.06, ['pipo', 4.4, 4.0, 'roxo', 0.4])],
  saiDeCena: ['pipo'],
}));
const POS_PIPO = (o = {}) => CACA2({ sem: [...SEMC, 'pipo', ...(o.sem || [])], pos: { brutos: BRP, ...(o.pos || {}) }, redes: { brutos: 'roxo', ...(o.redes || {}) }, dx: o.dx ?? 2.4, ...o });
// 78. o Davi caído
C.push(cena('O Davi nunca tinha se sentido tão pequeno.', {
  cenario: FL, camera: PERTO(2.4, 1.5), momento: 'caca', foco16: ['davi'], elementos: POS_PIPO({ davi: { pose: 'caido-lado' } }),
  acoes: [a(0.4, 'trocar', { alvo: 'davi', estado: 'parado' }), a(0.5, 'expressao', { alvo: 'davi', rosto: 'triste', durF: 0.5 })],
}));
// 79–87: duas moitas na frente, à esquerda; a Lili puxa o Davi e os dois se escondem atrás delas (mesma coluna, um pouco mais fundo)
const MOITA2 = () => S('moita2', 'mato', -1.6, 1.4), MOITA3 = () => S('moita3b', 'mato', -3.0, 1.0);
const ESC_D = [-0.6, 2.2], ESC_L = [-2.3, 1.5];
C.push(cena('A Lili puxou ele para trás de uma moita.', {
  cenario: FL, camera: CAM(0.4), momento: 'caca', foco16: ['davi', 'lili'], elementos: [...POS_PIPO({ lili: {} }), MOITA2(), MOITA3()],
  acoes: [a(0.05, 'correr', { alvo: 'lili', para: { x: 1.2, z: 2.4 }, durF: 0.2 }), a(0.3, 'correr', { alvo: 'lili', para: { x: ESC_L[0], z: ESC_L[1] }, durF: 0.5 }),
    a(0.34, 'correr', { alvo: 'davi', para: { x: ESC_D[0], z: ESC_D[1] }, durF: 0.5 })],
}));
const ESC = (o = {}) => [...POS_PIPO({ lili: o.lili || { pose: 'abaixado' }, davi: o.davi || {}, ...o }).map((e) => (e.id === 'lili' ? { ...e, x: ESC_L[0], z: ESC_L[1] } : e.id === 'davi' ? { ...e, x: ESC_D[0], z: ESC_D[1] } : e)),
  MOITA2(), MOITA3()];
const TN = (x, z) => (e) => (e.id === 'tina' ? { ...e, x, z } : e);
C.push(cena('"Agora você entende? Cogumelo esperto se esconde."', {
  cenario: FL, camera: PERTO(-0.6, 1.5), momento: 'caca', foco16: ['davi', 'lili'], elementos: ESC(),
  acoes: [a(0.05, 'falar', { alvo: 'lili', texto: 'Agora você entende? Cogumelo esperto se esconde.' }), a(0.1, 'andar', { alvo: 'h5', para: 12.2, durF: 0.85 })],
}));
C.push(cena('Os dois prenderam a respiração.', {
  cenario: FL, camera: CAM(1.0), momento: 'caca', foco16: ['davi', 'lili', 'tina'], elementos: ESC({ pos: { h5: [12.2, 4.4] } }),
  acoes: [a(0.05, 'andar', { alvo: 'tina', para: { x: 5.0, z: 3.0 }, durF: 0.9 }), a(0.3, 'emocao', { alvo: 'davi', icone: '...' })],
}));
const P2 = { h5: [12.2, 4.4] };
C.push(cena('E o Davi ficou nervoso.', {
  cenario: FL, camera: PERTO(-0.4, 1.5), momento: 'caca', foco16: ['davi', 'lili'], elementos: ESC({ pos: P2 }).map(TN(5.0, 3.0)),
  acoes: [a(0.2, 'trocar', { alvo: 'davi', estado: 'espirro-antes' }), a(0.3, 'tremer', { intensidade: 0.05, durF: 0.3 })],
}));
C.push(cena('"Não. Não. Não espirra agora."', {
  cenario: FL, camera: PERTO(-0.6, 1.5), momento: 'caca', foco16: ['davi', 'lili'], elementos: ESC({ pos: P2, davi: { pose: 'espirro-antes' } }).map(TN(5.0, 3.0)),
  acoes: [a(0.05, 'falar', { alvo: 'davi', texto: 'Não. Não. Não espirra agora.' }), a(0.2, 'emocao', { alvo: 'lili', icone: '!' }), a(0.1, 'tremer', { intensidade: 0.04, durF: 0.8 }),
    a(0.3, 'andar', { alvo: 'tina', para: { x: 4.0, z: 2.6 }, durF: 0.6 })],
}));
C.push(cena('Ele espirrou baixinho. Os esporos caíram no chão e ninguém viu.', {
  cenario: FL, camera: PERTO(-0.4, 1.5), momento: 'caca', foco16: ['davi', 'lili'], elementos: ESC({ pos: P2, davi: { pose: 'espirro-antes' } }).map(TN(4.0, 2.6)),
  acoes: [a(0.05, 'trocar', { alvo: 'davi', estado: 'espirro', som: 'espirro' }), a(0.08, 'esporos', { alvo: 'davi', cor: 'azul', tamanho: 'pequeno' }), a(0.5, 'trocar', { alvo: 'davi', estado: 'parado' })],
}));
C.push(cena('Quase ninguém.', {
  cenario: FL, camera: CAM(3.0), momento: 'caca', foco16: ['tina', 'davi'], elementos: ESC({ pos: P2 }).map(TN(4.0, 2.6)),
  acoes: [a(0.1, 'emocao', { alvo: 'tina', icone: '?' }), a(0.2, 'andar', { alvo: 'tina', para: { x: 3.2, z: 2.4 }, durF: 0.5 })],
}));
// a Lili sai correndo pela frente, para a direita (longe do Davi); a Tina vai atrás dela
C.push(cena('A Lili saiu correndo para o lado contrário.', {
  cenario: FL, camera: CAM(1.6), momento: 'caca', foco16: ['lili', 'tina', 'davi'], elementos: ESC({ pos: P2, lili: {} }).map(TN(3.2, 2.4)),
  acoes: [a(0.05, 'correr', { alvo: 'lili', para: { x: 2.6, z: 0.6 }, durF: 0.6 }), a(0.3, 'andar', { alvo: 'tina', para: { x: 4.0, z: 1.0 }, durF: 0.4 })],
}));
const LILI_F = (e) => (e.id === 'lili' ? { ...e, x: 2.6, z: 0.6 } : e);
C.push(cena('Ela foi pega no lugar dele.', {
  cenario: FL, camera: CAM(1.8), momento: 'caca', foco16: ['lili', 'tina', 'davi'], elementos: ESC({ pos: P2, lili: {}, redes: { tina: 'vazia' } }).map(TN(4.0, 1.0)).map(LILI_F),
  acoes: [...PEGA('tina', 0.1, 0.06, ['lili', 4.0, 0.6, 'verde', -0.4]), a(0.6, 'expressao', { alvo: 'davi', rosto: 'chorando', durF: 0.4 })],
  saiDeCena: ['lili'],
}));
// 88. as redes cheias; a floresta vazia (só o Davi atrás da moita e os heróis)
const POS_FIM = { ...DEPOIS_PEGA, brutos: BRP, h5: [12.2, 4.4], tina: [4.0, 0.6] };
const SO_DAVI = (o = {}) => [davi(ESC_D[0], ESC_D[1], o.davi || {}), PEDRA(), MOITA2(), MOITA3(), ...HERS({ ...POS_FIM, ...(o.pos || {}) }, { ...CHEIAS, brutos: 'roxo', tina: 'verde', ...(o.redes || {}) })];
C.push(cena('Em menos de um minuto, a floresta estava vazia.', {
  cenario: FL, camera: CAM(2.4), momento: 'caca', elementos: SO_DAVI(),
  acoes: [a(0.1, 'andar', { alvo: 'h4', para: 6.4, durF: 0.6 }), a(0.2, 'pular', { alvo: 'tina', altura: 0.2, durF: 0.12 })],
  saiDeCena: COGS.map((_, k) => 'c' + k).filter((id) => !PEGOS.includes(id) && !SEMC.includes(id)),
}));
C.push(cena('Só sobrou o Davi.', {
  cenario: FL, camera: PERTO(-0.2, 1.5), momento: 'caca', foco16: ['davi'], elementos: SO_DAVI({ pos: { h4: [6.4, 2.2] } }),
  acoes: [a(0.1, 'trocar', { alvo: 'davi', estado: 'tremendo' }), a(0.5, 'emocao', { alvo: 'davi', icone: 'gota' })],
}));

// ===================================================================== ATO 6 — O DAVI ATINGIDO
// O círculo em volta do Davi (D, na frente das moitas): ninguém NA FRENTE dele. Cada herói numa coluna da tela (x − z) a ≥ 1,3 do vizinho,
// em arco atrás e dos lados; quem fica na coluna do Davi está bem mais fundo (a cabeça dele não encosta nos pés de ninguém).
const D = [0.4, 3.0];
const doD = (dc, dp) => { const c = D[0] - D[1] + dc, pr = D[0] + D[1] + dp; return [+((pr + c) / 2).toFixed(2), +((pr - c) / 2).toFixed(2)]; };   // (coluna, profundidade) relativas → (x, z)
const CIRC = { h6: doD(-3.7, 0.5), h5: doD(-2.4, 2.1), tina: doD(-1.1, 3.6), h4: doD(0.3, 5.1), denis: doD(1.7, 0.5), brutos: doD(3.0, 2.5) };
const DEN_PERTO = doD(1.2, 0.2);   // o Dênis chega mais perto para o golpe
const REDES_C = { ...CHEIAS, brutos: 'roxo', tina: 'verde' };
const CIRCULO = (o = {}) => [davi(o.dx ?? D[0], D[1], o.davi || {}), PEDRA(), MOITA2(), MOITA3(), ...HERS({ ...CIRC, ...(o.pos || {}) }, { ...REDES_C, ...(o.redes || {}) })];
C.push(cena('Os seis heróis fecharam o círculo.', {
  cenario: FL, camera: CAM(-0.4), momento: 'circulo', salto: true, elementos: CIRCULO(),
  acoes: [a(0, 'tremer', { intensidade: 0.1, durF: 0.08 }), a(0.2, 'pular', { alvo: 'davi', altura: 0.15, durF: 0.1 }), a(0.5, 'expressao', { alvo: 'denis', rosto: 'bravo', durF: 0.5 })],
}));
C.push(cena('O Davi recuava a passinhos deste tamanho.', {
  cenario: FL, camera: PERTO(-0.4, 1.6), momento: 'circulo', foco16: ['davi'], elementos: CIRCULO({ davi: { pose: 'tremendo' } }),
  acoes: [a(0.05, 'andar', { alvo: 'davi', para: 0.1, durF: 0.9, som: null })],
}));
const DX = 0.1;   // o Davi depois de recuar
C.push(cena('"Esse é grande demais", disse o Dênis. "Tem que pegar antes que cresça."', {
  cenario: FL, camera: CAM(0.2), momento: 'circulo', elementos: CIRCULO({ dx: DX, davi: { pose: 'tremendo' } }),
  acoes: [a(0.05, 'falar', { alvo: 'denis', texto: 'Esse é grande demais. Tem que pegar antes que cresça.' }), a(0.5, 'andar', { alvo: 'denis', para: { x: DEN_PERTO[0], z: DEN_PERTO[1] }, durF: 0.3 })],
}));
const C2 = (o = {}) => CIRCULO({ dx: DX, ...o, pos: { denis: DEN_PERTO, ...(o.pos || {}) } });
C.push(cena('A espada desceu, e o chapéu voou longe, floresta adentro.', {
  cenario: FL, camera: PERTO(DX + 0.6, 1.6), momento: 'circulo', foco16: ['davi', 'denis'], elementos: [...C2({ davi: { pose: 'tremendo' } }), S('chapeu', 'chapeu-davi', DX, D[1], { oculto: true, y: 0.94 })],
  acoes: [a(0.2, 'golpe', { alvo: 'denis', direcao: 'esquerda' }), a(0.22, 'trocar', { alvo: 'davi', estado: 'sem-chapeu-tremendo', som: 'dano' }), a(0.22, 'aparecer', { alvo: 'chapeu', som: null }),
    a(0.22, 'pular', { alvo: 'chapeu', para: [-9, 3], altura: 2.4, durF: 0.6 }), a(0.24, 'tremer', { intensidade: 0.35, durF: 0.1 }), a(0.24, 'flash', { intensidade: 0.4 })],
  saiDeCena: ['chapeu'],
}));
C.push(cena('Sem chapéu, o Davi era só uma bolinha tremendo.', {
  cenario: FL, camera: PERTO(-0.7, 1.4), momento: 'circulo', foco16: ['davi'], elementos: C2({ davi: { pose: 'sem-chapeu-tremendo' } }),
  acoes: [a(0.3, 'emocao', { alvo: 'davi', icone: 'gota' }), a(0.6, 'pular', { alvo: 'davi', altura: 0.1, durF: 0.08 })],
}));
// 95. longe dali, o chapéu cai aos pés do Beto
C.push(cena('E caiu bem aos pés do Beto.', {
  cenario: FL, camera: CAM(2.4, 2.4), momento: 'fundo', elementos: [...FUNDO({ abraco: 'tremendo', beto: true, bx: 2.6, rede: 'chapeu' }), S('chapeu', 'chapeu-davi', 3.4, 2.6, { y: 3, oculto: true })],
  acoes: [a(0.05, 'aparecer', { alvo: 'chapeu', som: null }), a(0.05, 'mover', { alvo: 'chapeu', para: [3.4, 0], durF: 0.4 }), a(0.48, 'som', { som: 'aterrissar' }), a(0.55, 'emocao', { alvo: 'beto', icone: '!' })],
}));
// 96. Pipo e Lili nas redes, olhando o Davi
C.push(cena('E o Pipo e a Lili, presos nas redes, viram tudo.', {
  cenario: FL, camera: PERTO(1.4, 1.9), momento: 'circulo', foco16: ['brutos', 'tina', 'davi'], elementos: C2({ davi: { pose: 'sem-chapeu-tremendo' } }),
  acoes: [a(0.2, 'pular', { alvo: 'r-brutos', altura: 0.1, durF: 0.1 }), a(0.4, 'pular', { alvo: 'r-tina', altura: 0.1, durF: 0.1 }), a(0.6, 'emocao', { alvo: 'tina', icone: '...' })],
}));
// 97. o Brutos abre a última rede (vazia) em cima do Davi
const REDE7 = (oculto) => S('rede7', 'rede-heroi', DX + 0.1, D[1], { y: 1.2, pose: 'vazia', ...(oculto ? { oculto: true } : {}) });
C.push(cena('O Brutos abriu a última rede.', {
  cenario: FL, camera: CAM(-0.2), momento: 'circulo', elementos: [...C2({ davi: { pose: 'sem-chapeu-tremendo' } }), REDE7(true)],
  acoes: [a(0.1, 'pular', { alvo: 'brutos', altura: 0.15, durF: 0.12 }), a(0.55, 'aparecer', { alvo: 'rede7', som: 'papel' })],
}));
const C3 = (o = {}) => [...C2(o), REDE7(false)];

// ===================================================================== ATO 7 — A ESCOLHA
C.push(cena('Então o Davi parou de tremer.', {
  cenario: FL, camera: PERTO(-0.6, 1.4), momento: 'circulo', foco16: ['davi'], elementos: C3({ davi: { pose: 'sem-chapeu-tremendo' } }),
  acoes: [a(0.4, 'trocar', { alvo: 'davi', estado: 'sem-chapeu' }), a(0.45, 'som', { som: 'suspense' })],
}));
C.push(cena('Olhou para o Pipo. Olhou para a Lili.', {
  cenario: FL, camera: CAM(0.4), momento: 'circulo', elementos: C3({ davi: { pose: 'sem-chapeu' } }),
  acoes: [a(0.1, 'pular', { alvo: 'r-brutos', altura: 0.1, durF: 0.1 }), a(0.55, 'pular', { alvo: 'r-tina', altura: 0.1, durF: 0.1 }), a(0.8, 'emocao', { alvo: 'davi', icone: 'coracao' })],
}));
C.push(cena('E, pela primeira vez, ficou nervoso de propósito.', {
  cenario: FL, camera: PERTO(-0.6, 1.4), momento: 'circulo', foco16: ['davi'], elementos: C3({ davi: { pose: 'sem-chapeu' } }),
  acoes: [a(0.5, 'trocar', { alvo: 'davi', estado: 'sem-chapeu-inspira', som: 'espirro-inspira' })],
}));
C.push(cena('"Ele vai fazer o quê?", riu o Brutos.', {
  cenario: FL, camera: CAM(0.2), momento: 'circulo', elementos: C3({ davi: { pose: 'sem-chapeu-inspira' } }),
  acoes: [a(0.05, 'falar', { alvo: 'brutos', texto: 'Ele vai fazer o quê?' }), a(0.3, 'expressao', { alvo: 'brutos', rosto: 'rindo', durF: 0.65 }), a(0.4, 'pular', { alvo: 'brutos', altura: 0.15, durF: 0.12 })],
}));
C.push(cena('Ele espirrou.', {
  cenario: FL, camera: PERTO(-0.6, 1.4), momento: 'circulo', foco16: ['davi'], elementos: C3({ davi: { pose: 'sem-chapeu-inspira' } }),
  acoes: [a(0.1, 'trocar', { alvo: 'davi', estado: 'sem-chapeu-espirro', som: 'espirro' }), a(0.12, 'esporos', { alvo: 'davi', cor: 'azul', tamanho: 'grande' }),
    a(0.12, 'tremer', { intensidade: 0.4, durF: 0.3 }), a(0.12, 'flash', { intensidade: 0.5, cor: '#5aa0f0' })],
}));
C.push(cena('A floresta inteira ficou azul.', {
  cenario: FL, camera: CAM(-0.4), momento: 'circulo', elementos: C3({ davi: { pose: 'sem-chapeu-espirro' } }),
  acoes: [a(0, 'esporos', { alvo: 'davi', cor: 'azul', tamanho: 'grande' }), a(0.02, 'flash', { intensidade: 0.5, cor: '#5aa0f0', durF: 0.95 }),
    a(0.3, 'emocao', { alvo: 'denis', icone: '!' }), a(0.4, 'emocao', { alvo: 'tina', icone: '!' })],
}));
C.push(cena('O Brutos bocejou. A Tina bocejou.', {
  cenario: FL, camera: CAM(0.6), momento: 'circulo', elementos: C3({ davi: { pose: 'sem-chapeu' } }),
  acoes: [a(0, 'esporos', { alvo: 'davi', cor: 'azul', tamanho: 'flutuando' }), a(0.05, 'expressao', { alvo: 'brutos', rosto: 'surpreso', durF: 0.4 }), a(0.55, 'expressao', { alvo: 'tina', rosto: 'surpreso', durF: 0.4 }),
    a(0.1, 'emocao', { alvo: 'brutos', icone: 'zzz' }), a(0.6, 'emocao', { alvo: 'tina', icone: 'zzz' })],
}));
// 105. os seis caem dormindo onde estavam (todos ATRÁS do Davi: ele continua na frente); as redes caem no chão, para FORA do círculo.
// As redes do Pipo (Brutos) e da Lili (Tina) rolam para a frente do Davi, perto dele (é ali que ele vai abri-las).
const DORME = { brutos: 'heroi-brutos-dormindo', tina: 'heroi-tina-dormindo', denis: 'heroi-denis-dormindo', h4: 'heroi-aventureiro-dormindo', h5: 'heroi-aventureira-dormindo', h6: 'heroi-grandao-dormindo' };
const POS_DORME = { ...CIRC, denis: DEN_PERTO };
const REDE_CHAO = { brutos: [1.6, 1.6], tina: [-2.0, 2.2] };
const lugarRede = (id) => REDE_CHAO[id] || (() => { const [x, z] = POS_DORME[id], fora = x - z < D[0] - D[1] ? -1 : 1; return [+(x + 0.4 * fora).toFixed(2), +(z - 0.4 * fora).toFixed(2)]; })();
const DORMIDOS = (oc = false) => HEROIS.map(([id]) => P('d' + id, DORME[id], POS_DORME[id][0], POS_DORME[id][1], { ...F, ...(oc ? { oculto: true } : {}) }));
const REDES_CHAO = (vazias = [], oc = false) => HEROIS.map(([id]) => { const [x, z] = lugarRede(id); return S('rc-' + id, 'rede-heroi', x, z, { pose: vazias.includes('rc-' + id) ? 'vazia' : REDES_C[id], ...(oc ? { oculto: true } : {}) }); });
C.push(cena('E os seis heróis caíram dormindo no chão.', {
  cenario: FL, camera: CAM(-0.4), momento: 'circulo', elementos: [...C3({ davi: { pose: 'sem-chapeu' } }), ...DORMIDOS(true), ...REDES_CHAO([], true)],
  acoes: [a(0, 'esporos', { alvo: 'davi', cor: 'azul', tamanho: 'flutuando' }),
    ...HEROIS.flatMap(([id], k) => [a(0.05 + k * 0.13, 'sumir', { alvo: id, som: null }), a(0.05 + k * 0.13, 'sumir', { alvo: 'e-' + id, som: null }), a(0.05 + k * 0.13, 'sumir', { alvo: 'r-' + id, som: null }),
      a(0.05 + k * 0.13, 'aparecer', { alvo: 'd' + id, som: k % 2 ? null : 'aterrissar' }), a(0.05 + k * 0.13, 'aparecer', { alvo: 'rc-' + id, som: null })]),
    a(0.9, 'sumir', { alvo: 'rede7', som: null })],
  saiDeCena: [...HEROIS.flatMap(([id]) => [id, 'e-' + id, 'r-' + id]), 'rede7'],
}));
const DORMINDO = (o = {}) => [davi(o.dx ?? DX, o.dz ?? D[1], o.davi || { pose: 'sem-chapeu' }), PEDRA(), MOITA2(), MOITA3(), ...DORMIDOS(), ...REDES_CHAO(o.vazias || [])];
// 106. longe dali: o Beto e os três veem a nuvem azul passar
C.push(cena('Só um herói não dormiu: o que tinha ido longe demais atrás do menorzinho.', {
  cenario: FL, camera: CAM(2.4, 2.4), momento: 'fundo', elementos: [...FUNDO({ abraco: 'tremendo', beto: true, bx: 2.6, rede: 'chapeu' }), S('chapeu', 'chapeu-davi', 3.4, 2.6)],
  acoes: [a(0.05, 'flash', { intensidade: 0.3, cor: '#5aa0f0', durF: 0.5 }), a(0.1, 'esporos', { posicao: [0, 2.5, 6], cor: 'azul', tamanho: 'flutuando' }),
    a(0.4, 'emocao', { alvo: 'beto', icone: '!' }), a(0.6, 'trocar', { alvo: 'irmaos', estado: 'parado' })],
}));

// ===================================================================== ATO 8 — A VIRADA
// o Davi vai até a rede do Pipo (na frente, à direita) e empurra com a cabeça; depois a da Lili (na frente, à esquerda)
const JUNTO_P = [0.9, 1.7], JUNTO_L = [-1.1, 2.3];
C.push(cena('O Davi não tinha braços. Então abriu as redes com a cabeça.', {
  cenario: FL, camera: CAM(0.0), momento: 'circulo', elementos: DORMINDO(),
  acoes: [a(0, 'esporos', { alvo: 'davi', cor: 'azul', tamanho: 'flutuando' }), a(0.1, 'andar', { alvo: 'davi', para: { x: JUNTO_P[0], z: JUNTO_P[1] }, durF: 0.3 }), a(0.45, 'trocar', { alvo: 'davi', estado: 'sem-chapeu-empurrar' }),
    a(0.65, 'trocar', { alvo: 'rc-brutos', estado: 'vazia', som: 'item' }), a(0.8, 'trocar', { alvo: 'davi', estado: 'sem-chapeu' })],
}));
const PIPO_F = [-0.2, 0.6], LILI_FIM = [-1.8, 0.6];
C.push(cena('O Pipo saiu rolando.', {
  cenario: FL, camera: PERTO(0.4, 1.6), momento: 'circulo', foco16: ['davi', 'pipo'], elementos: [...DORMINDO({ dx: JUNTO_P[0], dz: JUNTO_P[1], vazias: ['rc-brutos'] }), pipo(1.8, 0.6, { oculto: true })],
  acoes: [a(0.05, 'aparecer', { alvo: 'pipo', som: 'puf' }), a(0.1, 'pular', { alvo: 'pipo', para: { x: PIPO_F[0], z: PIPO_F[1] }, altura: 0.3, durF: 0.5 }), a(0.7, 'emocao', { alvo: 'pipo', icone: 'coracao' })],
}));
C.push(cena('A Lili saiu e olhou para ele de um jeito diferente.', {
  cenario: FL, camera: CAM(0.0), momento: 'circulo', foco16: ['davi', 'pipo', 'lili'],
  elementos: [...DORMINDO({ dx: JUNTO_P[0], dz: JUNTO_P[1], vazias: ['rc-brutos'] }), pipo(PIPO_F[0], PIPO_F[1]), lili(-3.2, 1.2, { oculto: true })],
  acoes: [a(0.02, 'andar', { alvo: 'davi', para: { x: JUNTO_L[0], z: JUNTO_L[1] }, durF: 0.2 }), a(0.24, 'trocar', { alvo: 'davi', estado: 'sem-chapeu-empurrar' }), a(0.3, 'trocar', { alvo: 'rc-tina', estado: 'vazia', som: 'item' }),
    a(0.32, 'aparecer', { alvo: 'lili', som: 'puf' }), a(0.36, 'pular', { alvo: 'lili', para: { x: LILI_FIM[0], z: LILI_FIM[1] }, altura: 0.25, durF: 0.15 }),
    a(0.4, 'trocar', { alvo: 'davi', estado: 'sem-chapeu' }), a(0.55, 'expressao', { alvo: 'lili', rosto: 'surpreso', durF: 0.4 })],
}));
const AMIGOS = () => [pipo(PIPO_F[0], PIPO_F[1]), lili(LILI_FIM[0], LILI_FIM[1])];
// os cogumelos que voltam ficam nas beiradas, longe dos heróis dormindo e do Davi
const COGS_VOLTA = [[-3.6, 0.4], [-4.6, 1.4], [6.4, 2.2], [7.8, 1.9], [-5.8, 0.4], [-2.8, 3.8]];
const VAZ = ['rc-brutos', 'rc-tina'];
C.push(cena('Um por um, os cogumelos voltaram.', {
  cenario: FL, camera: CAM(0.0), momento: 'circulo', elementos: [...DORMINDO({ dx: JUNTO_L[0], dz: JUNTO_L[1], vazias: VAZ }), ...AMIGOS(), ...COGS_VOLTA.map(([x, z], k) => P('v' + k, COMUNS[k % 3], x, z, { ...F, oculto: true }))],
  acoes: [...HEROIS.filter(([id]) => !['brutos', 'tina'].includes(id)).map(([id], k) => a(0.05 + k * 0.12, 'trocar', { alvo: 'rc-' + id, estado: 'vazia', som: k ? null : 'item' })),
    ...COGS_VOLTA.map((_, k) => a(0.08 + k * 0.12, 'aparecer', { alvo: 'v' + k, som: k % 2 ? null : 'puf' }))],
}));
// 110b. o furo da votação "resgatar os levados": os primeiros capturados já iam numa carroça, lá no fundo, puxada pelo caçador do ato 2
C.push(cena('Mas os primeiros já iam numa carroça para a vila.', {
  cenario: FL, camera: { x: 2.75, z: 2.2, y: -1.0, travado: true }, momento: 'circulo',
  elementos: [...DORMINDO({ dx: JUNTO_L[0], dz: JUNTO_L[1], vazias: HEROIS.map(([id]) => 'rc-' + id) }), ...AMIGOS(), ...COGS_VOLTA.map(([x, z], k) => P('v' + k, COMUNS[k % 3], x, z, F)),
    S('carroca', 'carroca-jaula', 4.2, 3.7), P('cacador', 'cavaleiro', 6.0, 3.25, { virado: 'direita' })],
  acoes: [a(0, 'mover', { alvo: 'carroca', para: { x: 9.2, z: 3.7 }, durF: 1 }), a(0, 'andar', { alvo: 'cacador', para: { x: 11.0, z: 3.25 }, durF: 1 }),
    a(0.3, 'emocao', { alvo: 'lili', icone: '!' }), a(0.45, 'expressao', { alvo: 'davi', rosto: 'assustado', durF: 0.5 }), a(0.55, 'emocao', { alvo: 'pipo', icone: 'gota' })],
  saiDeCena: ['carroca', 'cacador'],
}));
// do 111 em diante: o Davi vai para a frente, entre os amigos e o Beto (que chega pela direita, na frente)
const DF = [1.6, 1.0];
const TODOS = (o = {}) => [...DORMINDO({ dx: o.dx ?? DF[0], dz: o.dz ?? DF[1], davi: o.davi, vazias: HEROIS.map(([id]) => 'rc-' + id) }), ...AMIGOS(), ...COGS_VOLTA.map(([x, z], k) => P('v' + k, COMUNS[k % 3], x, z, F)), ...(o.extra || [])];
const BETO_V = (x = 3.6, ex = {}) => [B(x, 1.0, ex), REDEB('parado'), S('chapeu', 'chapeu-davi', 0, 0, { sobre: { id: 'beto', dx: -0.5, dy: 0.7 } })];
C.push(cena('Aí o Beto voltou. Com o chapéu na mão.', {
  cenario: FL, camera: CAM(2.0), momento: 'circulo', foco16: ['davi', 'beto', 'lili', 'pipo'], elementos: TODOS({ dx: JUNTO_L[0], dz: JUNTO_L[1], davi: { pose: 'sem-chapeu' }, extra: BETO_V(10) }),
  acoes: [a(0, 'andar', { alvo: 'beto', para: 3.6, durF: 0.8 }), a(0.85, 'emocao', { alvo: 'lili', icone: '!' })],
}));
C.push(cena('O Davi não fugiu. Ficou na frente dos amigos. De novo.', {
  cenario: FL, camera: CAM(1.2), momento: 'circulo', foco16: ['davi', 'beto', 'lili', 'pipo'], elementos: TODOS({ dx: JUNTO_L[0], dz: JUNTO_L[1], davi: { pose: 'sem-chapeu' }, extra: BETO_V() }),
  acoes: [a(0.1, 'andar', { alvo: 'davi', para: { x: DF[0], z: DF[1] }, durF: 0.4 }), a(0.6, 'trocar', { alvo: 'davi', estado: 'sem-chapeu-tremendo' })],
}));
const DAVI_T = { pose: 'sem-chapeu-tremendo' };
C.push(cena('Um cogumelo até domingo. Era só baixar a rede.', {
  cenario: FL, camera: PERTO(2.4, 2.0), momento: 'circulo', foco16: ['davi', 'beto'], elementos: TODOS({ davi: DAVI_T, extra: BETO_V() }),
  acoes: [a(0.1, 'expressao', { alvo: 'beto', rosto: 'pensativo', durF: 0.5 }), a(0.65, 'trocar', { alvo: 'rb', estado: 'golpe' }), a(0.9, 'trocar', { alvo: 'rb', estado: 'parado' })],
}));
// 114. os três cogumelinhos saem de trás das pernas dele e param na frente, à direita
const TRES = (oc) => [['menor', 'cogumelinho', 2.6], ['irmao1', 'cogumelinho-roxo', 4.5], ['irmao2', 'cogumelinho-verde', 5.3]].map(([id, sp, x]) => P(id, sp, x, 1.4, oc ? { oculto: true } : {}));
const TRES_POS = { menor: [2.4, 0.2], irmao1: [4.6, 0.2], irmao2: [5.6, 0.2] };
C.push(cena('Mas, de trás das pernas dele, saíram os três cogumelinhos.', {
  cenario: FL, camera: PERTO(2.6, 1.8), momento: 'circulo', foco16: ['davi', 'beto', 'menor', 'irmao2'], elementos: [...TODOS({ davi: DAVI_T, extra: BETO_V() }), ...TRES(true)],
  acoes: [a(0.25, 'emocao', { alvo: 'lili', icone: '!' }), a(0.3, 'aparecer', { alvo: 'menor', som: null }), a(0.35, 'aparecer', { alvo: 'irmao1', som: null }), a(0.4, 'aparecer', { alvo: 'irmao2', som: null }),
    ...Object.entries(TRES_POS).map(([id, [x, z]], k) => a(0.45 + k * 0.05, 'correr', { alvo: id, para: { x, z }, durF: 0.35 }))],
}));
const TRES_F = () => Object.entries(TRES_POS).map(([id, [x, z]]) => P(id, { menor: 'cogumelinho', irmao1: 'cogumelinho-roxo', irmao2: 'cogumelinho-verde' }[id], x, z));
// 115. o Beto põe o chapéu no Davi (chega mais perto e volta)
C.push(cena('O Davi não tinha braços. Então o Beto pôs o chapéu nele.', {
  cenario: FL, camera: PERTO(2.0, 1.9), momento: 'circulo', foco16: ['davi', 'beto'], elementos: [...TODOS({ davi: DAVI_T, extra: BETO_V() }), ...TRES_F()],
  acoes: [a(0.1, 'andar', { alvo: 'beto', para: 3.0, durF: 0.4 }), a(0.6, 'sumir', { alvo: 'chapeu', som: null }), a(0.6, 'trocar', { alvo: 'davi', estado: 'parado', som: 'item' }),
    a(0.75, 'andar', { alvo: 'beto', para: 3.6, durF: 0.2 })],
  saiDeCena: ['chapeu'],
}));
const FIM = (o = {}) => [...TODOS({ davi: { pose: o.davi || 'parado' }, extra: [B(3.6, 1.0, o.b || {}), REDEB('parado')] }), ...TRES_F()];
// 116. o chapéu cresce na frente de todo mundo
C.push(cena('E o chapéu cresceu. Na frente de todo mundo.', {
  cenario: FL, camera: CAM(1.4), momento: 'circulo', foco16: ['davi', 'beto', 'lili', 'pipo'], elementos: FIM(),
  acoes: [a(0.2, 'trocar', { alvo: 'davi', estado: 'grande', som: 'revelar' }), a(0.2, 'magia', { alvo: 'davi' }), a(0.22, 'flash', { intensidade: 0.5 }),
    a(0.6, 'emocao', { alvo: 'lili', icone: '!' })],
}));
// 117. o Beto prende a respiração (relance do pergaminho com o monstro)
C.push(cena('O Beto prendeu a respiração. Era agora que virava monstro.', {
  cenario: FL, camera: CAM(1.8), momento: 'circulo', foco16: ['davi', 'beto'], elementos: [...FIM({ davi: 'grande' }), HIST('monstro', true)],
  acoes: [a(0.05, 'expressao', { alvo: 'beto', rosto: 'assustado', durF: 0.9 }), a(0.5, 'aparecer', { alvo: 'historia', som: 'suspense' }), a(0.55, 'trocar', { alvo: 'historia', estado: 'aceso' }), a(0.85, 'sumir', { alvo: 'historia', som: null })],
}));
C.push(cena('Mas o Davi não virou monstro.', {
  cenario: FL, camera: PERTO(1.4, 1.7), momento: 'circulo', foco16: ['davi'], elementos: FIM({ davi: 'grande' }),
  acoes: [a(0.3, 'pular', { alvo: 'davi', altura: 0.2, durF: 0.15 }), a(0.5, 'emocao', { alvo: 'davi', icone: 'coracao' })],
}));
C.push(cena('Ele só agradeceu.', {
  cenario: FL, camera: PERTO(1.8, 1.8), momento: 'circulo', foco16: ['davi', 'beto'], elementos: FIM({ davi: 'grande' }),
  acoes: [a(0.1, 'trocar', { alvo: 'davi', estado: 'reverencia' }), a(0.7, 'emocao', { alvo: 'beto', icone: '...' })],
}));
C.push(cena('Os heróis não capturavam os cogumelos por serem fracos.', {
  cenario: FL, camera: CAM(0.6), momento: 'circulo', elementos: FIM({ davi: 'grande' }),
  acoes: [a(0.1, 'pular', { alvo: 'pipo', altura: 0.25, durF: 0.12 }), a(0.3, 'pular', { alvo: 'lili', altura: 0.25, durF: 0.12 }), a(0.5, 'pular', { alvo: 'menor', altura: 0.2, durF: 0.12 })],
}));
C.push(cena('Capturavam antes que eles crescessem.', {
  cenario: FL, camera: PERTO(2.2, 1.9), momento: 'circulo', foco16: ['davi', 'beto'], elementos: FIM({ davi: 'grande' }),
  acoes: [a(0.2, 'expressao', { alvo: 'beto', rosto: 'surpreso', durF: 0.75 }), a(0.4, 'som', { som: 'revelar' })],
}));

// ===================================================================== ATO 9 — CALLBACK E GANCHO
C.push(cena('No domingo, o Beto saiu da guilda com zero de XP.', {
  cenario: TV, camera: SALA(2), salto: true, elementos: [P('brutos', 'heroi-brutos', -4.0, 1.4), P('tina', 'heroi-tina', -0.4, 0.8), P('denis', 'heroi-denis', 2.0, 1.2), B(4.0, 1.2), REDEB('ombro')],
  acoes: [a(0.05, 'emocao', { alvo: 'denis', icone: 'raiva' }), a(0.3, 'andar', { alvo: 'beto', para: 8.4, durF: 0.6 }), a(0.92, 'sumir', { alvo: 'beto', som: 'porta' }), a(0.92, 'sumir', { alvo: 'rb', som: null })],
  saiDeCena: ['beto', 'rb'],
}));
C.push(cena('Ele podia ter costurado o buraco da rede.', {
  cenario: VL, camera: PERTO(-3.4, 2.2), elementos: [B(-3.4, 3.4), REDEB('parado'), P('v1', 'camponesa', -8, 4.6, F)],
  acoes: [a(0, 'andar', { alvo: 'v1', para: -6, durF: 0.8 }), a(0.3, 'expressao', { alvo: 'beto', rosto: 'pensativo', durF: 0.65 })],
}));
C.push(cena('Não costurou.', {
  cenario: VL, camera: PERTO(-3.4, 2.2), elementos: [B(-3.4, 3.4), REDEB('parado'), P('v1', 'camponesa', -6, 4.6, F)],
  acoes: [a(0.05, 'trocar', { alvo: 'rb', estado: 'ombro' }), a(0.2, 'expressao', { alvo: 'beto', rosto: 'feliz', durF: 0.75 })],
}));
// 125–128: o Davi vai embora com os cogumelos (plano aberto) e, longe dele, no fundo, o goblin olha; depois close no goblin
// (pedido do usuário: sem moita na frente; o goblin só fica longe do Davi e a câmera fecha nele). Votação curta por cima do goblin.
const GX = 9.8, GZ = 6.2;   // longe do toco do cenário (7.4, 5.4), nada na frente dele
const ALMAS = [[GX - 0.8, GZ - 0.2, 1.5], [GX + 0.8, GZ - 0.3, 1.7], [GX, GZ + 0.6, 2.2]];
const GOB = (o = {}) => [P('gob', 'goblin', GX, GZ, o.gob || {}), ...ALMAS.map(([x, z, y], k) => S('alma' + k, 'fogo-fatuo', x, z, { y, pose: 'verde', ...(o.almas ? {} : { oculto: true }) }))];
const VAI = [['davi', 'cogumelo-davi', 1.8, 4.2, { pose: 'grande' }], ['pipo', 'cogumelo-pipo', 2.8, 3.7, {}], ['lili', 'cogumelo-lili', 0.8, 3.7, {}],
  ['e1', 'cogumelo-comum', 3.6, 4.7, F], ['e2', 'cogumelo-roxo', 2.4, 4.7, F]];
C.push(cena('Mas alguém, naquela floresta, não tinha dormido.', {
  cenario: FL, camera: CAM(3.0), momento: 'goblin', foco16: ['davi', 'gob'],
  elementos: [...VAI.map(([id, sp, x, z, ex]) => P(id, sp, x, z, ex)), ...GOB()],
  acoes: [...VAI.map(([id, , x, z], k) => a(0.02 + k * 0.03, 'andar', { alvo: id, para: { x: x - 6.5, z }, durF: 0.9 })),
    ...ALMAS.map((_, k) => a(0.35 + k * 0.15, 'aparecer', { alvo: 'alma' + k, som: k ? null : 'fantasma' }))],
  saiDeCena: VAI.map(([id]) => id),
}));
C.push(cena('Escondido na moita, um goblin bruxo anotava tudo.', {
  cenario: FL, camera: PERTO(GX, 2.0), momento: 'goblin', foco16: ['gob'], elementos: [...GOB({ almas: true })],
  acoes: [a(0.05, 'trocar', { alvo: 'gob', estado: 'anotando' }), a(0.5, 'pular', { alvo: 'alma1', altura: 0.2, durF: 0.2 })],
}));
C.push(cena('"Ele cresceu", sussurrou. E as chamas verdes tremeram em volta dele.', {
  cenario: FL, camera: PERTO(GX, 2.0), momento: 'goblin', foco16: ['gob'], elementos: [...GOB({ almas: true })],
  acoes: [a(0.05, 'falar', { alvo: 'gob', texto: 'Ele cresceu.' }), a(0.45, 'trocar', { alvo: 'gob', estado: 'conjurar', som: 'magia' }), a(0.46, 'flash', { intensidade: 0.35, cor: '#7af0a0' }),
    a(0.5, 'tremer', { intensidade: 0.15, durF: 0.2 })],
}));
// votação curta (≤ 3 s) de volta no Davi (pedido do usuário): ele e os amigos na clareira, o Davi em dúvida ("?")
C.push(cena('E agora? O Davi tenta resgatar os levados, ou segue para as ruínas no centro da floresta? Comenta.', {
  cenario: FL, camera: { x: 0.375, z: 2.2, y: 0.85, zoom: 2, travado: true }, salto: true,
  elementos: [davi(-1.0, 3.6, { pose: 'grande' }), pipo(0.4, 2.6), lili(-2.4, 4.8)],
  acoes: [a(0.02, 'placar', { estilo: 'escolha', opcoes: ['RESGATAR', 'RUÍNAS'], icones: ['rede', 'ruinas'], cores: ['#e05a4a', '#9aa0ac'], durF: 0.96 }),
    a(0.05, 'emocao', { alvo: 'davi', icone: '?' }), a(0.35, 'pular', { alvo: 'pipo', altura: 0.2, durF: 0.15 }), a(0.55, 'pular', { alvo: 'davi', altura: 0.25, durF: 0.15 }),
    a(0.75, 'pular', { alvo: 'lili', altura: 0.2, durF: 0.15 })],
}));

// ---------- expressões (as reações descritas no ROTEIRO.md) e cortes de zoom (~1 a cada 3 cenas)
rostos(C, [[3, 'davi', 'assustado', 0.3], [12, 'davi', 'pensativo', 0.5], [15, 'davi', 'surpreso', 0.5], [17, 'lili', 'bravo', 0.2], [18, 'davi', 'pensativo', 0.05, 0.4],
  [24, 'davi', 'envergonhado', 0.05, 0.45], [27, 'davi', 'feliz', 0.5], [27, 'pipo', 'feliz', 0.5], [29, 'lili', 'assustado', 0.05], [35, 'lili', 'bravo', 0.05], [36, 'davi', 'feliz', 0.1],
  [42, 'tina', 'rindo', 0.3], [42, 'brutos', 'bravo', 0.85], [48, 'denis', 'bravo', 0.3], [56, 'tina', 'feliz', 0.1], [58, 'davi', 'assustado', 0.5], [66, 'tina', 'feliz', 0.4],
  [69, 'beto', 'surpreso', 0.5], [75, 'pipo', 'assustado', 0.65], [76, 'davi', 'bravo', 0.4], [80, 'lili', 'bravo', 0.05], [83, 'lili', 'assustado', 0.25], [85, 'tina', 'pensativo', 0.2],
  [92, 'denis', 'bravo', 0.1], [96, 'tina', 'pensativo', 0.6], [98, 'davi', 'bravo', 0.6], [99, 'davi', 'triste', 0.1, 0.7], [113, 'davi', 'bravo', 0.1, 0.5], [119, 'davi', 'feliz', 0.6],
  [121, 'davi', 'rindo', 0.4], [121, 'lili', 'feliz', 0.4]]);
cortesZoom(C, [[5, 'dh', 0.82], [17, 'lili', 0.25], [30, 'cacador', 0.75], [42, 'tina', 0.5], [50, 'beto', 0.8], [57, 'davi', 0.7], [61, 'lili', 0.1], [72, 'beto', 0.75],
  [75, 'pipo', 0.65], [86, 'lili', 0.1], [90, 'denis', 0.5], [97, 'brutos', 0.6], [101, 'brutos', 0.3], [103, 'davi', 0.4], [113, 'davi', 0.6], [118, 'beto', 0.05], [8, 'dh', 0.3], [21, 'davi', 0.5], [24, 'pipo', 0.82], [31, 'davi', 0.3], [47, 'beto', 0.6], [56, 'enc', 0.2], [59, 'brutos', 0.6], [63, 'davi', 0.2],
  [69, 'beto', 0.5], [78, 'davi', 0.5], [87, 'davi', 0.6], [89, 'davi', 0.4], [94, 'davi', 0.3], [104, 'brutos', 0.05], [109, 'lili', 0.5], [127, 'gob', 0.3]]);
// cortes secos entre as cenas (o "branco" fica só na morte e no acordar)
C.forEach((c, i) => { if (!c.transicao) c.transicao = 'corte'; });
// a rua do acidente: sem carros automáticos (o carro da cena é o único)
for (const c of C) if (c.cenario === VL) c.remover = [...(c.remover || []), 'tocha1', 'tocha2'];   // as tochas viravam postes enormes nos closes da vila
for (const c of C) if (c.cenario === RT) { c.vidaNaRua = false; c.rua = { postes: false }; }   // sem postes no ato 1b inteiro (não pulam entre cenas)

const CAB = ['ISEKAI — Davi, EPISÓDIO LONGO 1 (16:9, sem legenda gravada): "Reencarnei como o monstro mais fraco desse mundo"',
  'RASCUNHO gerado por ferramentas/roteiros/c20-davi-longo.mjs a partir do ROTEIRO.md (não editar à mão: mudar o script e rodar de novo).',
  'Narração: UM único áudio do narrador (narracao/narracao-completa.mp3). Texto: npm run narracao -- isekai-davi-longo-01'];
salvar('isekai-davi-longo-01', CAB, R);
// 16:9: cada câmera põe quem tem papel (ou o "foco16" da cena) no meio, inteiro (cabeça e pés dentro, longe das bordas)
await enquadrar16('isekai-davi-longo-01', CAB, R);
