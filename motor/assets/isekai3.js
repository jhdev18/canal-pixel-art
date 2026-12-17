// PROTÓTIPOS (aguardando aprovação) — série ISEKAI do Davi, leva 3 (episódio longo, pedido do usuário em 11/12/2026):
//   davi-humano (o Davi antes de renascer: garoto pequeno, camiseta vermelha de bolinhas e mochila bege — as cores do cogumelo),
//   vitor-humano (o maior da turma, moletom cinza com faixa verde), menina-bola (a menina que ele salva), cogumelinho (o "menorzinho" e os irmãos) + cogumelinhos-abraco (os três tremendo),
//   heróis com nome dormindo (heroi-brutos/-tina/-denis-dormindo, com "zzz"), mosquito, passarinho, folha-grande (a sombra
//   que o Pipo divide), folha-seca (folha morta → terra → broto), poca-reflexo (a poça enchendo a tela: o Davi se vendo) e caneca.
//   Estilo próprio (nada copiado de jogos): contorno escuro, poucas cores.
import { Pix } from '../pixel.js';
import { registrarSprites } from '../sprites.js';
import { pessoaComSentado as pessoa } from './moradores.js';
import { deitar, tico } from './isekai.js';
import { miniCogumelo, spriteHeroiNome } from './isekai2.js';

const K = '#2a1a1a';
const pinta = (p, t, dx = 0, dy = 0) => { for (let y = 0; y < t.h; y++) for (let x = 0; x < t.w; x++) { const i = (y * t.w + x) * 4; if (t.d[i + 3]) p.set(x + dx, y + dy, [t.d[i], t.d[i + 1], t.d[i + 2]]); } };

// ---------------------------------------------------------------- DAVI HUMANO (gerador de pessoas) e a menina da bola
// Camiseta vermelha com bolinhas brancas e mochila bege: as cores do chapéu e do caule do cogumelo (pista para quem presta atenção).
const DAVI_H = { cores: { pele: '#e8b48c', cabelo: '#3a2418', tronco: '#e8483a', calca: '#3a4a6a', sapato: '#f0ece4', meia: '#f0f0f0', mochila: '#e8d8b8' },
  cabelo: 'bagunçado', baixo: 'bermuda', mangaCurta: true, mochila: true, corpo: 'crianca' };
function bolinhas(q) {   // pontinhos brancos na camiseta vermelha (achada pela cor)
  for (let y = 0; y < q.h; y++) for (let x = 0; x < q.w; x++) { const i = (y * q.w + x) * 4;
    if (q.d[i + 3] && q.d[i] > 170 && q.d[i + 1] < 110 && q.d[i + 2] < 100 && (x * 3 + y * 5) % 7 === 0) q.set(x, y, '#fff8ec'); }
  return q;
}
function spriteDaviHumano() { const s = pessoa(DAVI_H); s.quadros = s.quadros.map((q) => (q && q.d ? bolinhas(q) : q)); return s; }
// Vítor: o maior da turma, que sempre pega o lugar de alguém (semente do futuro aprendiz do goblin).
// Moletom cinza-escuro com uma faixa verde no peito (a cor do goblin, como pista), corpo largo, cabelo curto, jeans.
const VITOR = { cores: { pele: '#d8a07a', cabelo: '#1e1a16', tronco: '#3c3c40', calca: '#3a5a8a', sapato: '#e8e4dc' },
  cabelo: 'curto', baixo: 'calca', corpo: 'largo' };
function faixaVerde(q) {   // faixa verde no peito do moletom (achado pela cor cinza do tronco)
  let y0 = -1, y1 = -1;
  for (let y = 0; y < q.h; y++) for (let x = 0; x < q.w; x++) if (q.d[(y * q.w + x) * 4 + 3]) { if (y0 < 0) y0 = y; y1 = y; }
  const a = y0 + Math.round((y1 - y0) * 0.52), b = a + 1;
  for (let y = a; y <= b; y++) for (let x = 0; x < q.w; x++) { const i = (y * q.w + x) * 4, r = q.d[i], g = q.d[i + 1], bl = q.d[i + 2];
    if (q.d[i + 3] && Math.abs(r - g) < 14 && Math.abs(g - bl) < 18 && r > 28 && r < 110) q.set(x, y, y === a ? '#4ac86a' : '#2e9a4e'); }
  return q;
}
function spriteVitor() { const s = pessoa(VITOR); s.quadros = s.quadros.map((q) => (q && q.d ? faixaVerde(q) : q)); return s; }
const MENINA = { cores: { pele: '#f0c4a0', cabelo: '#c8622a', tronco: '#f8d040', calca: '#3a8ac8', sapato: '#e84a6a', meia: '#f4f4f4' },
  cabelo: 'rabo-alto', baixo: 'saia', meias: true, mangaCurta: true, corpo: 'crianca' };

// ---------------------------------------------------------------- COGUMELINHO (o menorzinho), 14x14
function cogumelinho({ face = 'normal', perna = 'parado', cor = 0, dx = 0, dy = 0, abaixado = false } = {}) {
  const p = new Pix(14, 14); miniCogumelo(p, 7 + dx, 12 + dy, { face, perna, cor, abaixado }); return p.contorno(K);
}
function spriteCogumelinho(cor) {
  const quadros = [], anims = {}, add = (o) => { quadros.push(cogumelinho({ cor, ...o })); return quadros.length - 1; };
  const n0 = add({}), n1 = add({ dy: 1 }), a = add({ perna: 'a' }), b = add({ perna: 'b' });
  anims.parado = { q: [n0, n0, n1, n1], fps: 3 }; anims.andando = { q: [a, n0, b, n0], fps: 9 }; anims.correndo = { q: [a, b], fps: 16 };
  anims.pulando = { q: [a], fps: 1 };
  anims.tremendo = { q: [add({ face: 'medo', dx: -1 }), add({ face: 'medo', dx: 1 })], fps: 16 };
  anims.feliz = { q: [add({ face: 'feliz' }), add({ face: 'feliz', dy: 1 })], fps: 3 };
  anims.abaixado = { q: [add({ abaixado: true })], fps: 1 };
  return { quadros, anims, sombra: true, personagem: true };
}
// os três irmãos abraçados atrás do toco (34x15): o do meio é o menorzinho; tremendo = todos tremem juntos
function abraco(t = 0, face = 'medo') {
  const p = new Pix(34, 15);
  [[8, 1], [17, 0], [26, 2]].forEach(([x, cor], i) => miniCogumelo(p, x + (t && i !== 1 ? (i ? 1 : -1) * t : t), 13, { face, cor }));
  // bracinhos de caule se tocando entre eles
  for (const x of [11, 12, 21, 22]) p.set(x, 9, '#f6ead0');
  return p.contorno(K);
}

// ---------------------------------------------------------------- HERÓIS COM NOME DORMINDO (deitados + "zzz" subindo)
function zzz(q, fase) {
  const o = new Pix(q.w + 8, q.h + 10); pinta(o, q, 0, 10);
  const Z = (x, y, n) => { for (let k = 0; k < n; k++) { o.set(x + k, y, '#e8eef8'); o.set(x + k, y + n - 1, '#e8eef8'); o.set(x + n - 1 - k, y + k, '#e8eef8'); } };
  const cab = q.w - 4;   // a cabeça fica na ponta direita
  if (fase === 0) { Z(cab - 2, 5, 4); } else if (fase === 1) { Z(cab - 1, 4, 4); Z(cab + 3, 0, 3); } else { Z(cab - 2, 6, 3); Z(cab + 1, 1, 5); }
  return o;
}
function spriteDormindo(nome) {
  const s = spriteHeroiNome(nome), q = deitar(s.quadros[s.anims['rosto-feliz']?.q?.[0] ?? 0], 1);
  return { quadros: [0, 1, 2].map((f) => zzz(q, f)), anims: { parado: { q: [0, 1, 2], fps: 2 } }, sombra: true };
}

// ---------------------------------------------------------------- bichinhos da floresta
// mosquito (9x8): voando (asas batendo) e dormindo (caído de costas, perninhas para cima, "z")
function mosquito(f) {
  const p = new Pix(9, 8), C = '#4a3a3a', A = '#d8f0ff';
  if (f === 'dormindo') {
    p.ret(2, 5, 4, 2, C); p.set(1, 6, '#2a1e1e'); p.set(6, 5, '#7a3a3a');
    for (const x of [2, 4, 5]) p.set(x, 4, C); p.set(7, 1, '#e8eef8'); p.set(8, 1, '#e8eef8'); p.set(7, 3, '#e8eef8'); p.set(8, 3, '#e8eef8'); p.set(8, 2, '#e8eef8');
    return p;
  }
  p.ret(3, 4, 4, 2, C); p.set(2, 4, '#2a1e1e'); p.set(1, 5, '#7a3a3a'); p.set(0, 5, '#7a3a3a');   // corpo, cabeça e o ferrão
  for (const x of [3, 5, 6]) p.set(x, 6, C), p.set(x + (x === 3 ? -1 : 1), 7, C);
  if (f === 0) { p.ret(4, 1, 2, 3, A); p.ret(6, 2, 2, 2, A); } else { p.ret(4, 3, 3, 1, A); p.ret(7, 4, 2, 1, A); }
  return p;
}
// passarinho (11x10): parado (pulinho de vez em quando) e voando (asas para cima/baixo)
function passarinho(f) {
  const p = new Pix(11, 10), C = ['#c8622a', '#e88a4a', '#f8c080'], b = '#f8e8c8';
  p.elipse(5, 6, 3.5, 2.6, (x, y, ex, ey) => (ey > 0.2 ? b : Pix.tom(C, 0.7 - ey * 0.4, x, y)));
  p.circulo(8, 4, 2, C[1]); p.set(8, 3, K); p.set(10, 4, '#f0b030'); p.set(1, 5, C[0]); p.set(0, 4, C[0]);
  if (f === 'voa1') { p.ret(3, 1, 3, 3, C[0]); p.set(4, 0, C[0]); }
  else if (f === 'voa2') { p.ret(3, 7, 4, 2, C[0]); }
  else { p.ret(3, 5, 3, 2, C[0]); p.set(5, 9, '#8a5a2a'); p.set(7, 9, '#8a5a2a'); }
  return p.contorno('#3a1e14');
}

// ---------------------------------------------------------------- plantas que contam a história
// folha grande (30x24): a folha larga que o Pipo usa de sombrinha e divide com o Davi; o cabo fica no chão (x/z = pé do cabo)
function folhaGrande() {
  const p = new Pix(30, 24), V = ['#2e6a2a', '#4a8a34', '#6aac44', '#8ccc5a'];
  p.elipse(15, 7, 14, 6.5, (x, y, ex, ey) => Pix.tom(V, 0.8 - ey * 0.5 - Math.abs(ex) * 0.2, x, y));
  for (let x = 2; x <= 28; x++) p.set(x, 7 + Math.round(Math.abs(x - 15) * 0.12), V[0]);           // nervura do meio
  for (const x of [7, 11, 19, 23]) for (let k = 0; k < 4; k++) p.set(x + (x < 15 ? k : -k), 7 - k, V[1]); // nervuras de lado
  p.ret(14, 12, 2, 12, '#3a6a2a'); p.ret(15, 12, 1, 12, '#5a8a3a');                                  // cabo
  return p.contorno('#1e3a1a');
}
// folha seca virando terra e broto (16x14): seca → esfarelando → terra → broto
function folhaSeca(e) {
  const p = new Pix(16, 14), M = ['#7a4a24', '#a86a34', '#c8904a'], T = ['#3a2418', '#4e3222', '#64432c'];
  if (e === 'seca' || e === 'esfarela') {
    p.elipse(8, 10, 6.5, 2.6, (x, y, ex, ey) => (e === 'esfarela' && (x * 7 + y * 3) % 4 === 0 ? null : Pix.tom(M, 0.7 - ey * 0.4, x, y)));
    for (let x = 3; x <= 13; x++) p.set(x, 10, M[0]); p.set(1, 11, M[0]);
    if (e === 'esfarela') for (const [x, y] of [[2, 13], [5, 13], [11, 13], [14, 12], [9, 13]]) p.set(x, y, M[1]);
  } else {
    p.elipse(8, 12, 6, 1.6, (x, y, ex, ey) => Pix.tom(T, 0.6 - ey * 0.4, x, y));                    // montinho de terra escura
    if (e === 'broto') { p.ret(8, 6, 1, 6, '#4a8a34'); p.elipse(6, 6, 2.2, 1.2, '#6aac44'); p.elipse(10.5, 5, 2.4, 1.3, '#8ccc5a'); p.set(8, 5, '#8ccc5a'); }
  }
  return p.contorno('#24160e');
}
// caneca de madeira com espuma (9x10), para a comemoração na taverna (vai na mão com "sobre")
function caneca() {
  const p = new Pix(9, 10);
  p.ret(1, 3, 5, 7, '#9a6a3a'); p.ret(1, 3, 1, 7, '#c8904a'); for (const y of [5, 8]) p.ret(1, y, 5, 1, '#5a3a1e');
  p.ret(6, 4, 2, 1, '#6a4424'); p.ret(7, 4, 1, 4, '#6a4424'); p.ret(6, 7, 2, 1, '#6a4424');
  p.ret(0, 1, 7, 2, '#fff8ec'); p.set(2, 0, '#fff8ec'); p.set(4, 0, '#fff8ec');
  return p.contorno('#2a1a10');
}

// ---------------------------------------------------------------- A POÇA (close que OCUPA A TELA INTEIRA, como o pergaminho; 320x180)
// Pedido do usuário: o reflexo enche a tela. Água por todo o quadro (céu e copas das árvores refletidos), beirada de lama e capim
// só nas bordas, uma folha boiando e o Davi refletido grande (4x), ondulando com os anéis da água. Use "tela": true.
const AGUA = ['#2a5a7a', '#3a7aa0', '#5aa0c8', '#8ac8e8'];
function poca(face, onda) {
  const W = 320, H = 180, p = new Pix(W, H), cx = 160, cy = 96;
  const borda = (x, y) => {   // distância até a beirada irregular (negativo = fora da água)
    const ex = (x - cx) / 150, ey = (y - cy) / 84, r = Math.sqrt(ex * ex + ey * ey);
    return 1 - r + Math.sin(x * 0.11) * 0.025 + Math.cos(y * 0.17 + x * 0.05) * 0.02;
  };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const b = borda(x, y);
    if (b < -0.06) p.set(x, y, Pix.tom(['#2e5a24', '#3e7430', '#558c3c'], 0.5 + Math.sin(x * 0.7 + y) * 0.2, x, y));      // capim em volta
    else if (b < 0.015) p.set(x, y, Pix.tom(['#3a2a1a', '#5a4428', '#6e5634'], 0.5 + b * 4, x, y));                      // lama da beirada
    else p.set(x, y, Pix.tom(AGUA, 0.95 - (y / H) * 0.75 - Math.abs(x - cx) / W * 0.2, x, y));                      // água: céu claro no alto, fundo escuro embaixo
  }
  // copas das árvores refletidas nos cantos de cima (silhuetas escuras na água)
  for (const [x0, y0, r] of [[52, 40, 30], [268, 38, 34], [96, 26, 18], [226, 26, 16]]) p.elipse(x0, y0, r, 16, (x, y) => (borda(x, y) > 0.02 && (x + y) % 2 === 0 ? '#2a4a5a' : borda(x, y) > 0.02 ? '#34586a' : undefined));
  // anéis da água (crescem com a onda) em volta do Davi
  for (const k of [0, 1]) { const R = 80 + onda * 10 + k * 24; for (let a = 0; a < 360; a += 1.2) { const t = a * Math.PI / 180, X = cx + Math.cos(t) * R, Y = cy + 8 + Math.sin(t) * R * 0.32;
    if (borda(X, Y) > 0.03 && Math.floor(a / 6) % 2 === 0) p.set(X, Y, '#b8e4f8'); } }
  // o Davi refletido, 4x, ondulando de leve (as linhas de baixo balançam mais)
  const q = tico({ face }), E = 4;
  for (let y = 0; y < q.h; y++) for (let x = 0; x < q.w; x++) { const i = (y * q.w + x) * 4; if (!q.d[i + 3]) continue;
    const off = Math.round(Math.sin(y * 0.6 + onda * 2.1) * (y / q.h) * 2);
    const c = [q.d[i], q.d[i + 1], q.d[i + 2]].map((v, k) => Math.round(v * 0.86 + [58, 122, 160][k] * 0.14));
    for (let a = 0; a < E; a++) for (let b = 0; b < E; b++) p.set(cx - (q.w * E) / 2 + x * E + a + off, cy - (q.h * E) / 2 + 2 + y * E + b, c); }
  // folha boiando e brilhos
  const fx = 236 + onda * 2, fy = 128; p.elipse(fx, fy, 9, 4, (x, y, ex, ey) => Pix.tom(['#a86a34', '#c8904a', '#e0b060'], 0.7 - ey * 0.4, x, y)); for (let k = -7; k <= 7; k++) p.set(fx + k, fy, '#7a4a24');
  for (const [x, y, w] of [[54, 64, 16], [250, 58, 12], [70, 140, 12], [214, 156, 18], [120, 40, 8]]) for (let k = 0; k < w; k++) if ((k + onda) % 3) p.set(x + k, y, '#d8f2ff');
  return p;
}

// ---------------------------------------------------------------- CARROÇA-JAULA (os primeiros capturados indo para a vila)
// vista de lado, andando para a direita (o varal de puxar fica à direita); três cogumelos presos tremendo atrás das grades;
// as rodas giram (2 quadros). x/z = centro do pé, como os personagens.
function carrocaJaula(f, vazia = false) {
  const W = 78, H = 52, p = new Pix(W, H);
  const MAD = ['#d8a46a', '#a8743e', '#6e4626'], ESC = '#4a2e18';
  // rodas
  for (const cx of [17, 55]) {
    p.circulo(cx, 43, 8, (x, y, dx, dy) => { const r = Math.hypot(dx, dy); return r > 0.78 ? ESC : r > 0.62 ? MAD[2] : null; });
    const raios = f ? [[1, 1], [1, -1]] : [[1, 0], [0, 1]];
    for (const [ax, ay] of raios) for (let k = -5; k <= 5; k++) p.set(Math.round(cx + ax * k * (ax && ay ? 0.7 : 1)), Math.round(43 + ay * k * (ax && ay ? 0.7 : 1)), MAD[1]);
    p.circulo(cx, 43, 2, () => ESC);
  }
  // varal de puxar (para a direita)
  for (let x = 64; x < W - 1; x++) { const y = Math.round(34 - (x - 64) * 0.35); p.set(x, y, MAD[2]); p.set(x, y + 1, ESC); }
  // piso de tábuas
  for (let y = 31; y <= 37; y++) for (let x = 5; x <= 66; x++) p.set(x, y, y === 31 ? MAD[0] : y === 37 ? ESC : (x % 9 === 0 ? MAD[2] : y < 34 ? MAD[1] : MAD[2]));
  // palha no chão da jaula
  for (let x = 8; x <= 63; x++) { p.set(x, 30, (x * 7) % 5 ? '#e8cc6a' : '#c8a848'); if ((x * 3) % 4 === 0) p.set(x, 29, '#f0d878'); }
  // fundo da jaula (sombra lá dentro, para os cogumelos se destacarem)
  for (let y = 10; y <= 29; y++) for (let x = 8; x <= 63; x++) if (!p.opaco(x, y)) p.set(x, y, y < 13 ? '#3a2a22' : '#5a4434');
  // os presos (tremendo: cada quadro mexe 1 px para um lado)
  if (!vazia) [[20, 0], [36, 1], [51, 2]].forEach(([cx, cor], k) => miniCogumelo(p, cx + ((k + f) % 2 ? 1 : -1) * 0, 29 + ((k + f) % 2), { face: 'medo', cor }));
  const q = p.contorno(K);
  // grades e vigas por cima (sem contorno extra, para ficarem finas)
  const barra = (x, y0, y1, c = MAD[2]) => { for (let y = y0; y <= y1; y++) q.set(x, y, c); };
  for (let x = 13; x <= 59; x += 6) { barra(x, 10, 30, MAD[1]); barra(x + 1, 10, 30, ESC); }
  for (const x of [6, 7, 64, 65]) barra(x, 6, 31, x === 6 || x === 64 ? MAD[1] : ESC);   // postes dos cantos
  for (let x = 5; x <= 66; x++) { q.set(x, 7, MAD[0]); q.set(x, 8, MAD[1]); q.set(x, 9, ESC); }   // viga de cima
  for (const x of [5, 66]) for (let y = 6; y <= 37; y++) if (!q.opaco(x - (x === 5 ? 1 : -1), y)) q.set(x - (x === 5 ? 1 : -1), y, K);
  for (let x = 4; x <= 67; x++) q.set(x, 6, K);
  return q;
}
registrarSprites({
  'davi-humano': () => spriteDaviHumano(),
  'menina-bola': () => pessoa(MENINA),
  'vitor-humano': () => spriteVitor(),
  cogumelinho: () => spriteCogumelinho(0),
  'cogumelinho-roxo': () => spriteCogumelinho(1),
  'cogumelinho-verde': () => spriteCogumelinho(2),
  'cogumelinhos-abraco': () => ({ quadros: [abraco(0), abraco(1), abraco(0, 'feliz')], anims: { parado: { q: [0] }, tremendo: { q: [0, 1], fps: 14 }, feliz: { q: [2] } }, sombra: true }),
  'heroi-brutos-dormindo': () => spriteDormindo('heroi-brutos'),
  'heroi-tina-dormindo': () => spriteDormindo('heroi-tina'),
  'heroi-denis-dormindo': () => spriteDormindo('heroi-denis'),
  mosquito: () => ({ quadros: [mosquito(0), mosquito(1), mosquito('dormindo')], anims: { parado: { q: [0, 1], fps: 18 }, voando: { q: [0, 1], fps: 18 }, dormindo: { q: [2] } }, sombra: false }),
  passarinho: () => { const q = [passarinho('parado'), passarinho('voa1'), passarinho('voa2')];
    return { quadros: q, anims: { parado: { q: [0] }, voando: { q: [1, 2], fps: 10 } }, sombra: true }; },
  'folha-grande': () => ({ quadros: [folhaGrande()], anims: { parado: { q: [0] } }, sombra: true }),
  'folha-seca': () => { const est = ['seca', 'esfarela', 'terra', 'broto'];
    return { quadros: est.map(folhaSeca), anims: { parado: { q: [0] }, seca: { q: [0] }, esfarela: { q: [1] }, terra: { q: [2] }, broto: { q: [3] }, virando: { q: [0, 1, 2, 3], fps: 3, unica: true } }, sombra: false }; },
  caneca: () => ({ quadros: [caneca()], anims: { parado: { q: [0] } }, sombra: false }),
  'carroca-jaula': () => ({ quadros: [carrocaJaula(0), carrocaJaula(1), carrocaJaula(0, true), carrocaJaula(1, true)], anims: { parado: { q: [0, 1], fps: 8 }, vazia: { q: [2, 3], fps: 8 } }, sombra: true }),
  'poca-reflexo': () => { const f = ['normal', 'surpreso', 'assustado'], quadros = f.flatMap((e) => [0, 1, 2].map((o) => poca(e, o)));
    return { quadros, anims: { parado: { q: [0, 1, 2], fps: 3 }, surpreso: { q: [3, 4, 5], fps: 3 }, assustado: { q: [6, 7, 8], fps: 3 } }, sombra: false }; },
}, { grupo: 'Isekai (o cogumelo Davi)', status: 'protótipo', descricoes: {
  'davi-humano': 'o Davi antes de renascer (15 anos, pequeno para a idade): camiseta vermelha de bolinhas e mochila bege, as cores do cogumelo; poses do gerador (andar, correr, espirro, expressões)',
  'vitor-humano': 'o Vítor (colega do Davi, o maior da turma, que sempre pega o lugar de alguém): moletom cinza-escuro com faixa verde no peito — a cor do goblin, pista do futuro aprendiz do necromante; poses do gerador',
  'menina-bola': 'a menina pequena que corre atrás da bola (use com o sprite "bola"); rosto-chorando/assustado no susto',
  cogumelinho: 'o MENORZINHO da floresta (bem menor que o cogumelo comum): parado, andando, correndo, tremendo, feliz, abaixado; também cogumelinho-roxo e -verde (os irmãos)',
  'cogumelinhos-abraco': 'os três irmãos cogumelinhos abraçados (o do meio é o menorzinho); parado, tremendo, feliz',
  'heroi-brutos-dormindo': 'Brutos deitado dormindo com "zzz" subindo (também heroi-tina-dormindo e heroi-denis-dormindo)',
  mosquito: 'mosquito pequeno: voando (asas batendo) e dormindo (caído de costas com "z") — a pista do espirro',
  passarinho: 'passarinho laranja da floresta: parado e voando',
  'folha-grande': 'folha larga com cabo, usada de sombrinha (o Pipo divide com o Davi); x/z = pé do cabo',
  'folha-seca': 'folha morta que vira terra e brota (o trabalho dos cogumelos): seca, esfarela, terra, broto e virando (toca a sequência uma vez)',
  'carroca-jaula': 'carroça-jaula vista de lado (andando para a direita, varal à direita): três cogumelos presos tremendo atrás das grades, rodas girando; parado (com os presos) e vazia',
  caneca: 'caneca de madeira com espuma, na mão com "sobre" (comemoração na taverna)',
  'poca-reflexo': 'a poça OCUPANDO A TELA INTEIRA (320x180, como o pergaminho; use "tela": true): o Davi refletido grande, ondulando com os anéis da água, folha boiando; parado, surpreso, assustado',
} });
