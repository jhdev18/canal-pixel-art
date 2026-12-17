// PROTÓTIPOS (aguardando aprovação) — série ISEKAI do Davi, leva 2 (episódio longo, pedido do usuário em 08/12/2026):
//   encapuzado (os encapuzados da guilda: manto cinza, capuz fundo, só o queixo enrugado aparece, amuleto de chama verde),
//   beto (o novato que quer ser herói: túnica remendada) + rede-beto (puçá de cabo de madeira com um buraco no meio),
//   cogumelo-pipo (roxo, medroso) e cogumelo-lili (verde, mandona) — amigos do Davi, com rosto e expressões, menores que ele,
//   pergaminho-monstro (a "história" que a guilda ensina: o cogumelo gigante devorando a vila) e quadro-missoes (quadro da guilda).
//   Estilo próprio (nada copiado de jogos): contorno escuro, poucas cores, rosto expressivo.
import { Pix } from '../pixel.js';
import { registrarSprites } from '../sprites.js';
import { adicionarExpressoes } from '../expressoes.js';
import { pessoaComSentado as pessoa } from './moradores.js';
import { desenharTexto, larguraTexto } from '../fonte.js';
import { deitar, deCostas, inclinar } from './isekai.js';

const K = '#2a1a1a';
const VERDE = ['#c8ffd8', '#7af0a0', '#2ec870'];
const CAULE = { luz: '#fff8e8', base: '#f6ead0', sombra: '#d8c4a0' };

// ---------------------------------------------------------------- ENCAPUZADO (30x52)
// Manto cinza-chumbo até o chão, capuz fundo e pontudo caído para trás, o rosto todo na sombra: só o queixo velho e enrugado
// aparece (eles vivem de essência roubada há mil anos). Amuleto redondo com uma chama verde no peito (camada que brilha) —
// a marca da organização, igual às almas do goblin. Mãos ossudas e pálidas.
// pose: 'parado' | 'fala' (mão erguida, dedo para cima) | 'aponta' (braço estendido para a direita) | 'extrai' (as duas mãos para a frente)
const MANTO = ['#24242c', '#363642', '#4a4a58', '#5e5e6e'], PELE = ['#9a8a74', '#c0ae92', '#dccab0'];
function encapuzado({ pose = 'parado', dy = 0, boca = false, olhos = false, chama = 0, barra = 0 } = {}) {
  const W = 30, H = 52, p = new Pix(W, H), b = new Pix(W, H), cx = 14, y = (v) => v + dy;
  const brilha = (x, yy, c) => { p.set(x, yy, c); b.set(x, yy, c); };
  // manto: trapézio do ombro (y 22) ao chão (y 50), barra rasgada que balança andando
  for (let j = 22; j <= 50; j++) {
    const w = 6 + Math.round((j - 22) * 0.24);
    for (let x = -w; x <= w; x++) {
      if (j >= 48 && ((x + 30 + barra) % 4 === 0 || (j === 50 && (x + 30 + barra) % 4 === 1))) continue;   // barra rasgada
      p.set(cx + x, y(j), Pix.tom(MANTO, 0.62 - (x / w) * 0.4 - (j - 22) * 0.008, cx + x, j));
    }
  }
  for (let j = 30; j < 50; j++) p.set(cx - 1, y(j), MANTO[0]);                         // dobra do meio
  for (let x = -7; x <= 7; x++) p.set(cx + x, y(33), x % 3 === 0 ? '#6a5a3a' : '#4a3e2a');   // cinto de corda
  p.set(cx - 3, y(34), '#4a3e2a'); p.set(cx - 3, y(35), '#4a3e2a'); p.set(cx - 2, y(36), '#6a5a3a');
  // mangas e mãos
  const mao = (x, yy) => { p.ret(x, yy, 2, 2, PELE[1]); p.set(x, yy, PELE[2]); p.set(x + 1, yy + 1, PELE[0]); };
  const manga = (pts) => pts.forEach(([x, yy, w, h]) => p.ret(cx + x, y(yy), w, h, MANTO[2]));
  manga([[-9, 23, 3, 9], [-10, 30, 4, 3]]); mao(cx - 9, y(33));                         // braço esquerdo, caído
  if (pose === 'fala') {                                                                // braço direito erguido, dedo para cima
    manga([[7, 17, 3, 8], [8, 14, 3, 4]]); p.ret(cx + 8, y(11), 2, 3, PELE[1]); p.set(cx + 9, y(9), PELE[2]); p.set(cx + 9, y(10), PELE[1]);
  } else if (pose === 'aponta') {                                                       // braço estendido para a direita
    manga([[7, 22, 4, 4], [10, 21, 4, 4]]); p.ret(cx + 14, y(22), 2, 2, PELE[1]); p.ret(cx + 16, y(22), 2, 1, PELE[2]);
  } else if (pose === 'extrai') {                                                       // as duas mãos para a frente, dedos abertos
    manga([[7, 23, 3, 6], [9, 27, 3, 3]]); mao(cx + 10, y(29)); p.set(cx + 12, y(29), PELE[1]); p.set(cx + 12, y(30), PELE[0]);
  } else { manga([[7, 23, 3, 9], [7, 30, 4, 3]]); mao(cx + 8, y(33)); }
  // amuleto: cordão em V e medalhão com a chama verde
  for (let k = 0; k < 5; k++) { p.set(cx - 5 + k, y(23 + k), '#8a7a4a'); p.set(cx + 4 - k, y(23 + k), '#8a7a4a'); }
  p.circulo(cx - 0.5 + 0.5, y(29.5), 2.6, (xx, yy, ex, ey) => (ex * ex + ey * ey > 0.45 ? '#a8925a' : '#14181a'));
  const fl = [[0, 0], [-1, 0], [0, -1], [0, -2 - chama], [-1, -1]];
  fl.forEach(([x, yy], i) => brilha(cx + x, y(30 + yy), i === 0 ? VERDE[0] : VERDE[1]));
  // capuz: caimento largo sobre os ombros + cabeça + ponta caída para trás
  p.elipse(cx, y(22), 10, 4.5, (xx, yy, ex) => (yy < y(22) - 1 ? Pix.tom(MANTO, 0.75 - ex * 0.35, xx, yy) : Pix.tom(MANTO, 0.6 - ex * 0.4, xx, yy)));
  p.elipse(cx, y(14), 8, 9, (xx, yy, ex, ey) => Pix.tom(MANTO, 0.85 - ex * 0.35 - ey * 0.3, xx, yy));
  for (let k = 0; k < 8; k++) { const w = Math.max(0, Math.round(3.5 - k * 0.45)), dx = -Math.round(k * 0.55); for (let x = -w; x <= w; x++) p.set(cx + x + dx, y(6 - k), MANTO[k < 3 ? 2 : 1]); }
  // abertura do capuz: escuridão funda; só o queixo enrugado aparece embaixo
  p.elipse(cx, y(15), 5, 5.5, (xx, yy, ex, ey) => (ey > 0.35 ? null : '#07070a'));
  // metade de baixo do rosto: pele velha e chupada, nariz comprido, boca fina e rugas (queixo pontudo)
  p.elipse(cx, y(18.5), 4.2, 3.6, (xx, yy, ex, ey) => (ey < -0.5 ? null : Pix.tom(PELE, 0.75 - ey * 0.45 - ex * 0.25, xx, yy)));
  p.ret(cx - 1, y(21), 2, 2, PELE[1]); p.set(cx, y(23), PELE[0]);                     // queixo pontudo
  p.ret(cx - 1, y(15), 2, 2, PELE[0]); p.set(cx - 1, y(17), PELE[1]);                 // ponta do nariz saindo da sombra
  for (const [x, yy] of [[-3, 17], [-3, 18], [3, 17], [3, 18], [-2, 21], [2, 21]]) p.set(cx + x, y(yy), PELE[0]);   // rugas
  for (let x = -2; x <= 1; x++) p.set(cx + x, y(19), '#3a2018');                     // boca: risco fino
  if (boca) { p.set(cx - 1, y(20), '#140c0a'); p.set(cx, y(20), '#140c0a'); p.set(cx - 2, y(19), '#140c0a'); p.set(cx + 1, y(19), '#140c0a'); }
  for (let x = -4; x <= 4; x++) if (p.opaco(cx + x, y(16))) p.set(cx + x, y(16), x === -1 || x === 0 ? PELE[0] : '#07070a');   // borda da sombra do capuz
  if (olhos) for (const ox of [-3, 2]) { brilha(cx + ox, y(14), VERDE[1]); brilha(cx + ox + 1, y(14), VERDE[1]); brilha(cx + ox + (ox < 0 ? 1 : 0), y(13), VERDE[0]); }
  p.contorno('#0a0a0e');
  return [p, b];
}
function spriteEncapuzado() {
  const quadros = [], brilho = [], add = (op) => { const [q, l] = encapuzado(op); quadros.push(q); brilho.push(l); return quadros.length - 1; };
  const p0 = add({}), p1 = add({ dy: 1, chama: 1 });
  const f0 = add({ pose: 'fala' }), f1 = add({ pose: 'fala', boca: true, chama: 1 });
  const a0 = add({ pose: 'aponta' }), a1 = add({ pose: 'aponta', boca: true, chama: 1 });
  const o0 = add({ olhos: true }), o1 = add({ olhos: true, chama: 1, dy: 1 });
  const e0 = add({ pose: 'extrai', olhos: true, chama: 1 }), e1 = add({ pose: 'extrai', olhos: true, dy: -1 });
  const w0 = add({ barra: 1 }), w1 = add({ barra: 2, dy: 1, chama: 1 }), w2 = add({ barra: 3 });
  return { quadros, brilho, sombra: true, personagem: true, anims: {
    parado: { q: [p0, p0, p1, p1], fps: 3 }, falando: { q: [f0, f1], fps: 5 }, apontar: { q: [a0, a1], fps: 5 },
    olhos: { q: [o0, o0, o1, o1], fps: 3 }, extrair: { q: [e0, e1], fps: 6 },
    andando: { q: [w0, w1, w2, w1], fps: 6 }, correndo: { q: [w0, w1, w2, w1], fps: 10 }, pulando: { q: [w1], fps: 1 } } };
}

// ---------------------------------------------------------------- BETO, o novato (gerador de pessoas + remendos)
// Túnica verde-oliva gasta, calça marrom, cabelo castanho bagunçado. Os remendos (quadradinhos de outro pano, com pontos
// de costura) são pintados por cima da roupa em todas as poses, achando o pano pela cor.
const BETO = { cores: { pele: '#eab890', cabelo: '#7a4a22', tronco: '#7a8a4a', calca: '#6a4e34', sapato: '#4a3020', cinto: '#4a3020' },
  cabelo: 'bagunçado', mangaCurta: true, cinto: true, baixo: 'calca', corpo: 'crianca' };
function remendar(q) {
  const ehTunica = (r, g, bb) => g > r && g > bb + 20 && r > 70;          // tons de verde-oliva da túnica
  const ehCalca = (r, g, bb) => r > g && g > bb && r - bb > 40 && r < 140 && r > 70 && g < 110;
  const caixa = (f) => { let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1; for (let yy = 0; yy < q.h; yy++) for (let x = 0; x < q.w; x++) { const i = (yy * q.w + x) * 4; if (q.d[i + 3] && f(q.d[i], q.d[i + 1], q.d[i + 2])) { x0 = Math.min(x0, x); y0 = Math.min(y0, yy); x1 = Math.max(x1, x); y1 = Math.max(y1, yy); } } return x1 < 0 ? null : { x0, y0, x1, y1 }; };
  const remendo = (f, x, yy, cor, costura) => {
    for (let j = 0; j < 3; j++) for (let i = 0; i < 3; i++) { const k = ((yy + j) * q.w + x + i) * 4; if (q.d[k + 3] && f(q.d[k], q.d[k + 1], q.d[k + 2])) q.set(x + i, yy + j, (i + j) % 2 ? cor : costura === 1 && i === 1 ? '#e8d8b0' : cor); }
  };
  const t = caixa(ehTunica); if (t && t.y1 - t.y0 > 4) remendo(ehTunica, t.x0 + 1, t.y0 + 4, '#b8925a', 1);
  const c = caixa(ehCalca); if (c && c.y1 - c.y0 > 3) remendo(ehCalca, c.x1 - 3, c.y0 + Math.round((c.y1 - c.y0) * 0.45), '#8a9aa8', 1);
  return q;
}
function spriteBeto() { const s = pessoa(BETO); s.quadros = s.quadros.map((q) => (q && q.d ? remendar(q) : q)); return s; }

// a rede do Beto: puçá de cabo de madeira, aro torto e um BURACO no meio (fios soltos). Vai na mão com "sobre"
// (dx ~0.5, dy ~0.9). Estados: parado (em pé, ao lado), ombro (deitada no ombro), chapeu (com o chapéu do Davi dentro).
// O MENORZINHO (cogumelinho, 12x12 de desenho): bem menor que os cogumelos comuns, olhos grandes. by = linha dos pés.
// face: 'normal' | 'medo' | 'feliz' | 'apertado' (espremido no buraco); perna: 'parado' | 'a' | 'b'; cor 0 laranja, 1 roxo, 2 verde
const PAL_MINI = [['#e0a060', '#b8743a', '#7a4a24', '#f6e4c0'], ['#c8a0e0', '#9a6ab8', '#5a3a7a', '#f0e4f8'], ['#a0d080', '#6aa850', '#3a6a2a', '#f0f8e0']];
export function miniCogumelo(p, cx, by, { face = 'normal', perna = 'parado', cor = 0, abaixado = false } = {}) {
  const [l, b, sb, bola] = PAL_MINI[cor], d = abaixado ? 2 : 0;
  p.elipse(cx, by - 4 + d, 3, abaixado ? 2 : 3, (x, y, ex) => Pix.tom([CAULE.sombra, CAULE.base, CAULE.luz], 0.8 - ex * 0.3, x, y));
  if (!abaixado) { const pe = { parado: [0, 0], a: [-1, 0], b: [0, -1] }[perna]; p.set(cx - 2, by - 1 + pe[0], '#8a6a4a'); p.set(cx + 1, by - 1 + pe[1], '#8a6a4a'); p.set(cx - 2, by + pe[0], '#5a3424'); p.set(cx + 1, by + pe[1], '#5a3424'); }
  const cy = by - 8 + d;
  p.elipse(cx, cy, 5.5, 3.8, (x, y, ex, ey) => (y > cy + 1 ? null : Pix.tom([sb, b, l], 0.75 - ey * 0.55 - ex * 0.25, x, y)));
  p.set(cx - 2, cy - 1, bola); p.set(cx + 1, cy - 2, bola); p.set(cx + 2, cy - 2, bola); p.set(cx + 3, cy, bola);
  // rosto simétrico (o caule ocupa cx-3..cx+2): olhos de 1 px em cx-2 e cx+1, boca de 2 px em cx-1..cx
  const ey = by - 5 + d, B = '#5a2020', olho = (y0, alto) => { for (const x of [cx - 2, cx + 1]) for (let k = 0; k < alto; k++) p.set(x, y0 + k, K); };
  if (face === 'feliz') { olho(ey, 1); p.set(cx - 1, ey + 2, B); p.set(cx, ey + 2, B); p.set(cx - 3, ey + 1, '#f08a8a'); p.set(cx + 2, ey + 1, '#f08a8a'); }
  else if (face === 'apertado') { olho(ey, 1); p.set(cx - 3, ey - 1, K); p.set(cx + 2, ey - 1, K); p.set(cx - 1, ey + 2, B); p.set(cx, ey + 2, B); }   // > < espremido
  else if (face === 'medo') { olho(ey - 1, 2); p.set(cx - 1, ey + 2, K); p.set(cx, ey + 2, K); p.set(cx - 3, ey - 1, '#9ad8ff'); }   // boca aberta escura e gota de suor
  else { olho(ey - 1, 2); p.set(cx - 1, ey + 2, '#c86a6a'); p.set(cx, ey + 2, '#c86a6a'); }
}

function redeBeto(estado = 'parado') {
  const W = 26, H = 38, p = new Pix(W, H), M = '#9a6a3a', m = '#6a4424', R = '#d8c8a0', r = '#a8946a';
  const esc = { escapa1: 1, escapa2: 2, escapa3: 3 }[estado] || 0;   // o menorzinho escorregando pelo buraco (1 → 3)
  const saco = (cx, cy) => {
    if (estado === 'chapeu') {   // o chapéu vermelho do Davi aparecendo dentro do saco
      p.elipse(cx, cy + 3, 6, 4, (x, y, ex, ey) => (y < cy + 1 ? null : Pix.tom(['#a82a2a', '#e8483a', '#ff8a6a'], 0.7 - ey * 0.5, x, y)));
      p.set(cx - 2, cy + 4, '#fff8ec'); p.set(cx + 2, cy + 5, '#fff8ec');
    }
    p.elipse(cx, cy + 2, 7, 7, (x, y) => {
      const dx = x - cx, dy = y - (cy + 3);
      if (dx * dx + dy * dy < 7) return dx * dx + dy * dy > 3 && (x + y) % 2 ? '#c8b088' : undefined;   // o buraco, com fio solto
      return ((x + y) % 3 === 0 || (x - y + 60) % 3 === 0) ? r : undefined;
    });
    for (let a = 0; a < 48; a++) { const t = (a / 48) * Math.PI * 2; if (Math.sin(t) < -0.1) p.set(cx + Math.cos(t) * 7, cy + 2 + Math.sin(t) * 2, R); }   // aro (torto)
    p.set(cx - 7, cy + 2, R); p.set(cx + 7, cy + 3, R); p.set(cx + 6, cy + 4, R);
    // o menorzinho, por cima da malha para dar para ver: preso no saco (pegou) ou escorregando pelo buraco e caindo para o lado (escapa 1 → 3)
    const mini = (x, y, face) => { const t = new Pix(W, H); miniCogumelo(t, x, y, { face }); t.contorno(K); colar(p, t); };
    if (estado === 'pegou') mini(cx, cy + 7, 'medo');
    if (esc === 1) mini(cx, cy + 9, 'apertado');
    if (esc === 2) mini(cx + 3, cy + 14, 'apertado');
    if (esc === 3) mini(cx + 7, cy + 22, 'medo');
  };
  if (estado === 'ombro') {
    for (let k = 0; k < 18; k++) { p.set(2 + k, 24 - Math.round(k * 0.55), M); p.set(2 + k, 25 - Math.round(k * 0.55), m); }
    saco(19, 7);
  } else { p.ret(12, 14, 2, 23, M); p.ret(13, 14, 1, 23, m); saco(13, 4); }
  return p.contorno('#3a2a18');
}

// Quadro final 70x58 com o pé no CHÃO (antes 26x38 a 0,9 de altura): o desenho antigo vai em (22, 6), a mão do Beto fica em (35, 42).
// "golpe" agora é animado: levanta o puçá para trás, desce em arco e bate no chão ~1,4 à frente do Beto, de boca para baixo.
const BETO_MAO = [35, 42];
function redeBetoQuadro(estado = 'parado', ang = null) {
  const p = new Pix(70, 58), M = '#9a6a3a', m = '#6a4424', R = '#d8c8a0', r = '#a8946a';
  if (ang == null) { colar(p, redeBeto(estado), 22, 6); return p; }
  const [hx, hy] = BETO_MAO, t = (ang * Math.PI) / 180, ux = Math.cos(t), uy = Math.sin(t);
  for (let k = 0; k <= 22; k += 0.5) { p.set(Math.round(hx + ux * k), Math.round(hy + uy * k), M); p.set(Math.round(hx + ux * k - uy), Math.round(hy + uy * k + ux), m); }   // cabo
  const bx = hx + ux * 27, by = hy + uy * 27;                     // centro do saco, na ponta do cabo
  const baixo = ang > -25;                                        // descendo: a boca vira para o chão
  p.elipse(bx, by, 7, 7, (x, y) => {
    const dx = x - bx, dy = y - by;
    if (dx * dx + dy * dy < 6) return (x + y) % 2 ? '#c8b088' : undefined;   // o buraco
    return ((x + y) % 3 === 0 || (x - y + 60) % 3 === 0) ? r : undefined;
  });
  // aro: atravessado no cabo (de frente para a mão) ou embaixo (boca para o chão)
  for (let a = 0; a < 48; a++) {
    const w = (a / 48) * Math.PI * 2;
    if (baixo) p.set(bx + Math.cos(w) * 7, by + 5 + Math.sin(w) * 2, R);
    else p.set(bx - ux * 5 + (-uy) * Math.cos(w) * 7 + ux * Math.sin(w) * 2, by - uy * 5 + ux * Math.cos(w) * 7 + uy * Math.sin(w) * 2, R);
  }
  return p.contorno('#3a2a18');
}
function colar(p, t, ox = 0, oy = 0) { for (let y = 0; y < t.h; y++) for (let x = 0; x < t.w; x++) { const i = (y * t.w + x) * 4; if (t.d[i + 3]) p.set(x + ox, y + oy, [t.d[i], t.d[i + 1], t.d[i + 2]]); } }

// ---------------------------------------------------------------- PIPO e LILI, os amigos do Davi (24x24, menores que ele)
// Mesmo desenho dos cogumelos da floresta (chapéu com bolinhas, caule claro), com olhos de verdade, bochechas e expressões.
// Pipo: roxo, sobrancelhas preocupadas, treme por tudo. Lili: verde, um brotinho de folha no alto do chapéu, cílios e cara de mandona.
const PAL = { pipo: { luz: '#c8a0e0', base: '#9a6ab8', sombra: '#5a3a7a', bola: '#f0e4f8', bolaSombra: '#d0c0e0' },
  lili: { luz: '#a8d880', base: '#6aa850', sombra: '#3a6a2a', bola: '#f4fae6', bolaSombra: '#d0e0c0' } };
function rostoMini(p, cx, cy, e, quem) {   // cy = linha dos olhos; olhos 2x2 em x -3..-2 e 2..3
  const set = (x, y, c) => p.set(cx + x, cy + y, c);
  const W = '#ffffff', B = '#5a2020', R = '#f08a8a', L = '#9ad8ff';
  const olhos = (dx = 0, brilho = true) => { for (const ox of [-3, 2]) { set(ox + dx, 0, K); set(ox + dx + 1, 0, K); set(ox + dx, 1, K); set(ox + dx + 1, 1, K); if (brilho) set(ox + dx, 0, W); } };
  const fechados = () => { for (const ox of [-3, 2]) { set(ox - 1, 1, K); set(ox, 1, K); set(ox + 1, 1, K); set(ox + 2, 1, K); } };
  const arcos = () => { for (const ox of [-4, 2]) { set(ox, 1, K); set(ox + 1, 0, K); set(ox + 2, 1, K); } };
  const boca = (pts) => pts.forEach(([x, y]) => set(x, y, B));
  const sobr = (pts) => pts.forEach(([x, y]) => set(x, y, K));
  const cilios = () => { set(-4, -1, K); set(4, -1, K); };
  let boch = true;
  if (e === 'nenhum') return;
  switch (e) {
    case 'feliz': arcos(); boca([[-1, 3], [0, 3], [1, 2], [-2, 2]]); break;
    case 'rindo': arcos(); boca([[-2, 2], [-1, 2], [0, 2], [1, 2], [-1, 3], [0, 3]]); break;
    case 'triste': olhos(); sobr([[-4, -2], [-3, -2], [3, -2], [4, -2]]); set(-3, 2, L); boca([[-1, 3], [0, 3], [-2, 4], [1, 4]]); boch = false; break;
    case 'chorando': fechados(); for (const yy of [2, 3]) { set(-3, yy, L); set(3, yy, L); } boca([[-1, 3], [0, 3], [-1, 4], [0, 4]]); boch = false; break;
    case 'bravo': olhos(0, false); sobr([[-4, -2], [-3, -1], [4, -2], [3, -1]]); boca([[-1, 3], [0, 3], [-2, 4], [1, 4]]); boch = false; break;
    case 'surpreso': olhos(); sobr([[-4, -3], [-3, -3], [3, -3], [4, -3]]); boca([[-1, 3], [0, 3], [-1, 4], [0, 4]]); boch = false; break;
    case 'assustado':
      for (const ox of [-3, 2]) { set(ox, 0, W); set(ox + 1, 0, W); set(ox, 1, W); set(ox + 1, 1, W); set(ox + (ox < 0 ? 1 : 0), 1, K); }
      sobr([[-4, -2], [-2, -3], [4, -2], [2, -3]]); boca([[-2, 4], [-1, 3], [0, 4], [1, 3]]); set(-6, 0, L); boch = false; break;
    case 'envergonhado': arcos(); boca([[-1, 3], [0, 3]]); for (const x of [-4, 4]) { set(x, 2, R); set(x, 3, R); } boch = false; break;
    case 'pensativo': olhos(1, false); sobr([[3, -2], [4, -2]]); boca([[0, 3], [1, 3]]); break;
    case 'dormindo': fechados(); boca([[0, 3]]); break;
    case 'desmaio': for (const ox of [-3, 2]) { set(ox, 0, K); set(ox + 1, 1, K); set(ox + 1, 0, K); set(ox, 1, K); set(ox, 0, '#ffffff'); set(ox + 1, 1, '#ffffff'); } boca([[-1, 3], [0, 4], [1, 3]]); boch = false; break;   // olhos rodando
    case 'mandona': olhos(); sobr([[-4, -1], [-3, -1], [-2, -1], [2, -1], [3, -1], [4, -1]]); boca([[-1, 3], [0, 3], [1, 3]]); break;   // pálpebra baixa
    case 'preocupado': olhos(); sobr([[-3, -2], [-2, -3], [3, -2], [2, -3]]); boca([[-1, 3], [0, 3], [1, 4], [-2, 4]]); break;
    default: olhos(); boca([[-1, 3], [0, 3]]);
  }
  if (quem === 'lili' && !['feliz', 'rindo', 'chorando', 'dormindo', 'envergonhado'].includes(e)) cilios();
  if (boch) for (const x of [-4, 4]) set(x, 2, R);
}
export { spriteHeroiNomeExp as spriteHeroiNome };
export function amigo(quem, { perna = 'parado', face = null, dy = 0, dx = 0, abaixado = false, forma = 'comum' } = {}) {
  const W = 24, H = 27, p = new Pix(W, H), pal = PAL[quem], cx = 12 + dx;
  const f = face ?? (quem === 'pipo' ? 'preocupado' : 'mandona');
  const baixa = abaixado ? 3 : 0;
  // forma do corpo (em teste, o usuário escolhe): redondo (1ª versão), cilindro (caule alto até o chão),
  // classico (caule curto e um pouco barrigudo, com as perninhas aparecendo, como os cogumelos da floresta), barril (curto e largo)
  const LEG = '#6e4e34', SAP = '#5a3424';
  const pes = { parado: [[-2.5, 0], [1.5, 0]], a: [[-2.5, -1], [1.5, 0]], b: [[-2.5, 0], [1.5, -1]], pulo: [[-2.5, 1], [1.5, 1]] }[perna];
  const caule = (topo, base, larg) => { for (let yy = topo; yy <= base; yy++) { const w = larg(yy); for (let x = -w; x <= w; x++) {
    if ((yy === base) && Math.abs(x) >= w) continue; p.set(cx + x, yy, Pix.tom([CAULE.sombra, CAULE.base, CAULE.luz], 0.85 - (x + w) / (2 * w) * 0.7, cx + x, yy)); } } };
  const pernas = (y0) => { if (!abaixado) for (const [px, py] of pes) { p.ret(cx + px, y0 + py, 1, 22 - y0, LEG); p.ret(cx + px - 0.5, 22 + py + dy, 2, 1, SAP); } };
  let sy;
  if (forma === 'comum') {   // o desenho dos cogumelos da floresta (cogumelo-comum), 1,33 vez maior: caule redondo meio escondido sob o chapéu e perninhas de palito
    sy = 16 + dy + baixa; p.elipse(cx, sy, 6, abaixado ? 4 : 6, (x, y, ex) => Pix.tom([CAULE.sombra, CAULE.base, CAULE.luz], 0.8 - ex * 0.3, x, y));
    if (!abaixado) for (const [px, py] of pes) p.ret(cx + px * 1.2, 22 + py + dy, 2, 3, '#8a6a4a');
    const cyC = 10 + dy + baixa;
    p.elipse(cx, cyC, 10, 7.3, (x, y, ex, ey) => (y > cyC + 1 ? null : Pix.tom([pal.sombra, pal.base, pal.luz], 0.75 - ey * 0.55 - ex * 0.25, x, y)));
    for (const [bx, by, rr] of [[-4.7, -1.3, 1.7], [0.7, -4, 2], [5, -1.3, 1.6]]) p.circulo(cx + bx, cyC + by, rr, (x, y, ex, ey) => (ex + ey > 0.6 ? pal.bolaSombra : pal.bola));
    for (let x = cx - 8; x <= cx + 8; x++) p.set(x, cyC + 1, pal.sombra);
    if (quem === 'lili') { const tx = cx + 1, ty = Math.round(cyC - 7.3); p.set(tx, ty, '#3a6a2a'); p.set(tx, ty - 1, '#3a6a2a'); p.set(tx + 1, ty - 2, '#7ac850'); p.set(tx + 2, ty - 2, '#9ae070'); p.set(tx - 1, ty - 2, '#5aa840'); p.set(tx + 1, ty - 3, '#9ae070'); }
    rostoMini(p, cx, sy - 1 + (abaixado ? 1 : 0), f, quem);
    return p.contorno(K);
  }
  if (forma === 'redondo') { sy = 15 + dy + baixa; p.elipse(cx, sy, 5, abaixado ? 3.5 : 5, (x, y, ex) => Pix.tom([CAULE.sombra, CAULE.base, CAULE.luz], 0.8 - ex * 0.3, x, y)); pernas(20 + dy); sy -= 1; }
  else if (forma === 'cilindro') { caule(8 + dy + baixa, 21 + dy, (yy) => 4 + (yy > 17 + dy ? 1 : 0)); if (!abaixado) for (const [px, py] of pes) p.ret(cx + px - 0.5, 22 + py + dy, 2, 1, SAP); sy = 15 + dy + baixa; }
  else if (forma === 'barril') { const t = 8 + dy + baixa, bs = 18 + dy; caule(t, bs, (yy) => (yy === t || yy === bs ? 4 : 5)); pernas(19 + dy); sy = 14 + dy + baixa; }
  else { const t = 8 + dy + baixa, bs = 18 + dy; caule(t, bs, (yy) => (yy >= bs - 1 ? 3 : yy > t + 3 && yy < bs - 2 ? 5 : 4)); pernas(19 + dy); sy = 14 + dy + baixa; }   // classico
  const cy = 8 + dy + baixa, rx = abaixado ? 10 : 9, ry = abaixado ? 6 : 6.5;
  p.elipse(cx, cy, rx, ry, (x, y, ex, ey) => (y > cy + 1 ? null : Pix.tom([pal.sombra, pal.base, pal.luz], 0.75 - ey * 0.55 - ex * 0.25, x, y)));
  for (const [bx, by, rr] of [[-4.5, -1.5, 1.6], [0.5, -4, 1.8], [4.8, -1.5, 1.4]]) p.circulo(cx + bx, cy + by, rr, (x, y, ex, ey) => (ex + ey > 0.6 ? pal.bolaSombra : pal.bola));
  for (let x = Math.round(cx - rx + 1); x <= Math.round(cx + rx - 1); x++) p.set(x, cy + 1, pal.sombra);
  if (quem === 'lili') { const tx = cx + 1, ty = Math.round(cy - ry); p.set(tx, ty, '#3a6a2a'); p.set(tx, ty - 1, '#3a6a2a'); p.set(tx + 1, ty - 2, '#7ac850'); p.set(tx + 2, ty - 2, '#9ae070'); p.set(tx - 1, ty - 2, '#5aa840'); p.set(tx + 1, ty - 3, '#9ae070'); }
  rostoMini(p, cx, sy - 1 + (abaixado ? -1 : 0), f, quem);
  return p.contorno(K);
}
function spriteAmigo(quem) {
  const quadros = [], anims = {}, add = (op) => { quadros.push(amigo(quem, op)); return quadros.length - 1; };
  const n0 = add({}), n1 = add({ dy: 1 }), a = add({ perna: 'a' }), b = add({ perna: 'b', dy: 1 });
  anims.parado = { q: [n0, n0, n1, n1], fps: 3 }; anims.andando = { q: [a, n0, b, n0], fps: 8 }; anims.correndo = { q: [a, n1, b, n1], fps: 14 };
  anims.pulando = { q: [add({ perna: 'pulo' })], fps: 1 };
  anims.tremendo = { q: [add({ face: 'assustado', dx: -1 }), add({ face: 'assustado', dx: 1 })], fps: 16 };
  anims.abaixado = { q: [add({ abaixado: true })], fps: 1 };   // escondido: chapéu baixo, quase no chão
  anims['abaixado-tremendo'] = { q: [add({ abaixado: true, face: 'assustado', dx: -1 }), add({ abaixado: true, face: 'assustado', dx: 1 })], fps: 16 };
  anims.dormindo = { q: [add({ face: 'dormindo' })], fps: 1 };
  // leva 3: desmaiado (caiu de costas, deitado de lado, olhos em espiral = X) e batendo o pé (brava, um pé sobe e desce rápido)
  { const n = quadros.push(deitar(amigo(quem, { face: 'desmaio' }), 1)) - 1;   // deitado de lado, rosto junto com o corpo
    const t = (k) => quadros.push(inclinar(amigo(quem, { face: 'assustado' }), k)) - 1;
    anims.desmaiado = { q: [n], fps: 1 }; anims.desmaiando = { q: [t(3), t(6), n], fps: 10, unica: true }; }
  anims['batendo-pe'] = { q: [add({ face: 'bravo', perna: 'a' }), add({ face: 'bravo' })], fps: 8 };
  const s = { quadros, anims, sombra: true, personagem: true };
  adicionarExpressoes(s, (e) => [amigo(quem, { face: e }), amigo(quem, { face: e, dy: 1 })]);
  return s;
}

// ---------------------------------------------------------------- objetos da guilda
// PERGAMINHO DA HISTÓRIA (44x46, num cavalete): o que a guilda ensina — um cogumelo gigante de olhos vermelhos e dentes
// pisando nas casinhas da vila. Estados: parado; aceso (o encapuzado mostra: a tinta dos olhos brilha).
function pergaminho(aceso = false) {
  const W = 44, H = 46, p = new Pix(W, H), b = new Pix(W, H), PAP = ['#c8b088', '#e0cca4', '#f0e2c0'], T = '#4a3020';
  p.ret(8, 30, 2, 16, '#6a4424'); p.ret(34, 30, 2, 16, '#6a4424'); p.ret(21, 32, 2, 14, '#5a3a20');   // pés do cavalete
  for (let y = 3; y < 33; y++) for (let x = 4; x < 40; x++) p.set(x, y, Pix.tom(PAP, 0.75 - (y - 3) * 0.008 - Math.abs(x - 22) * 0.008, x, y));
  for (const yy of [1, 33]) { p.ret(2, yy, 40, 3, '#b89868'); p.ret(2, yy, 40, 1, '#d8c094'); p.set(1, yy + 1, '#8a6a44'); p.set(42, yy + 1, '#8a6a44'); }   // rolos
  // vila: casinhas pequenas embaixo (algumas tortas, esmagadas)
  for (const [x, alt, torta] of [[6, 5, 0], [12, 4, 1], [29, 5, 0], [35, 4, 0]]) {
    p.ret(x, 30 - alt, 5, alt, '#a8845a'); p.ret(x + 2, 29, 1, 1, T);
    for (let k = 0; k < 3; k++) p.ret(x - 1 + k + torta, 30 - alt - 1 - k, 7 - k * 2, 1, '#8a3a2a');
  }
  // o "monstro": cogumelo enorme, chapéu vermelho com bolinhas, olhos bravos e boca de dentes
  p.elipse(22, 13, 12, 8, (x, y, ex, ey) => (y > 14 ? null : Pix.tom(['#8a2020', '#c83a2a', '#e86a4a'], 0.7 - ey * 0.5, x, y)));
  for (const [bx, by] of [[16, 9], [24, 7], [29, 11]]) p.circulo(bx, by, 1.6, '#f0e2c0');
  for (let x = 11; x <= 33; x++) p.set(x, 15, '#6a1a1a');
  p.ret(16, 16, 12, 9, '#e8dcc0'); p.ret(16, 16, 1, 9, '#c8b898');
  for (const [ox] of [[18], [24]]) { p.set(ox, 18, T); p.set(ox + 1, 18, T); const c = aceso ? '#ff3a3a' : '#c82a2a'; p.set(ox, 19, c); p.set(ox + 1, 19, c); if (aceso) { b.set(ox, 19, c); b.set(ox + 1, 19, c); } }
  p.ret(18, 22, 8, 2, '#3a1414'); for (const x of [18, 20, 22, 24]) p.set(x, 22, '#f8f0e0');   // boca de dentes
  p.ret(15, 25, 3, 3, '#e8dcc0'); p.ret(26, 25, 3, 3, '#e8dcc0');                                // pés pisando
  for (const [x, y] of [[5, 13], [6, 12], [38, 14], [39, 13], [37, 20]]) p.set(x, y, T);         // riscos de tremor
  p.contorno('#3a2410');
  return [p, b];
}
// QUADRO DE MISSÕES DA GUILDA (48x44, de pé): tábua com papéis pregados; o do meio é o cartaz da caça (um cogumelo desenhado).
// Estados: parado; dobro (um carimbo vermelho "X2" em cima do cartaz — a guilda vai pagar o dobro).
function quadroMissoes(dobro = false) {
  const W = 48, H = 44, p = new Pix(W, H), MAD = ['#6a4424', '#8a5a34', '#a8784a'];
  p.ret(6, 34, 3, 10, '#5a3a20'); p.ret(39, 34, 3, 10, '#5a3a20');
  for (let y = 2; y < 36; y++) for (let x = 2; x < 46; x++) p.set(x, y, (x < 4 || x > 43 || y < 4 || y > 33) ? Pix.tom(MAD, 0.8 - (y - 2) * 0.01, x, y) : Pix.tom(['#a07850', '#b8905e', '#c8a06a'], 0.6 + ((x * 7 + y * 3) % 5) * 0.04, x, y));
  const papel = (x, y, w, h, linhas) => { p.ret(x, y, w, h, '#efe4c8'); p.ret(x, y + h - 1, w, 1, '#c8b890'); p.set(x + (w >> 1), y + 1, '#a83a2a'); for (let k = 0; k < linhas; k++) p.ret(x + 1, y + 3 + k * 2, w - 2 - (k % 2) * 2, 1, '#8a7a60'); };
  papel(6, 7, 9, 11, 4); papel(7, 21, 8, 10, 3); papel(33, 6, 9, 9, 3); papel(34, 18, 8, 12, 4);
  // cartaz do meio: um cogumelo e a palavra
  p.ret(17, 6, 14, 26, '#f4ead0'); p.ret(17, 31, 14, 1, '#c8b890'); p.set(24, 7, '#a83a2a');
  p.elipse(24, 14, 5, 3.5, (x, y, ex, ey) => (y > 14 ? null : ey < -0.3 ? '#e86a4a' : '#c83a2a')); p.set(22, 12, '#fff8ec'); p.set(26, 13, '#fff8ec');
  p.ret(22, 15, 4, 4, '#e8dcc0'); p.set(23, 16, K); p.set(25, 16, K);
  const esc = (t, x, y, cor) => desenharTexto({ fillStyle: cor, fillRect(px, py, w, h) { p.ret(Math.round(px), Math.round(py), w, h, this.fillStyle); } }, t, x, y, cor);
  esc('XP', 20, 22, '#3a2a1a');
  if (dobro) {   // carimbo vermelho torto
    p.ret(27, 3, 15, 10, '#8a1a1a'); p.ret(28, 4, 13, 8, '#e8483a'); esc('X2', 29, 5, '#fff4e0');
  }
  return p.contorno('#2a1a10');
}

registrarSprites({
  encapuzado: () => spriteEncapuzado(),
  beto: () => spriteBeto(),
  'rede-beto': () => {   // "sobre" o Beto com dy 0 (o pé do quadro no chão): dx 0.55, dy 0
    const q = ['parado', 'ombro', 'chapeu', 'pegou', 'escapa1', 'escapa2', 'escapa3'].map((e) => redeBetoQuadro(e));
    const g = [-100, -120, -70, -30, 5, 18].map((a) => (q.push(redeBetoQuadro('golpe', a)), q.length - 1));
    return { quadros: q, anims: { parado: { q: [0] }, ombro: { q: [1] }, chapeu: { q: [2] }, pegou: { q: [3] }, escapa: { q: [3, 4, 5, 6, 0], fps: 5, unica: true },
      golpe: { q: [...g, g[5]], fps: 16, unica: true } }, sombra: false };
  },
  'cogumelo-pipo': () => spriteAmigo('pipo'),
  'cogumelo-lili': () => spriteAmigo('lili'),
  'pergaminho-monstro': () => { const [a, ba] = pergaminho(), [c, bc] = pergaminho(true); return { quadros: [a, c], brilho: [ba, bc], anims: { parado: { q: [0] }, aceso: { q: [1, 0], fps: 3 } }, sombra: true }; },
  'quadro-missoes': () => ({ quadros: [quadroMissoes(), quadroMissoes(true)], anims: { parado: { q: [0] }, dobro: { q: [1] } }, sombra: true }),
}, { grupo: 'Isekai (o cogumelo Davi)', status: 'protótipo', descricoes: {
  encapuzado: 'encapuzado da guilda (a organização do goblin): manto cinza até o chão, capuz fundo com o rosto na sombra, só o queixo velho aparece, amuleto de chama verde; parado, falando (dedo erguido), apontar, olhos (verdes acesos), extrair (mãos para a frente), andando',
  beto: 'o Beto, novato que quer ser herói (túnica verde-oliva remendada); anda, senta e tem expressões; usar com a rede-beto',
  'rede-beto': 'a rede do Beto (puçá de cabo de madeira com um buraco no meio), com "sobre" o Beto; estados parado, ombro, chapeu (com o chapéu do Davi dentro), pegou (o menorzinho dentro), escapa (ele escorrega pelo buraco e cai; toca uma vez) e golpe (a rede descendo)',
  'cogumelo-pipo': 'Pipo, amigo medroso do Davi (roxo, menor que ele); parado/andando/correndo/pulando, tremendo, abaixado(-tremendo), dormindo e expressões',
  'cogumelo-lili': 'Lili, amiga mandona do Davi (verde, brotinho no chapéu); mesmos estados do Pipo',
  'pergaminho-monstro': 'pergaminho num cavalete com a história da guilda: cogumelo gigante pisando na vila; parado, aceso (olhos vermelhos piscando)',
  'quadro-missoes': 'quadro de missões da guilda com o cartaz da caça aos cogumelos; parado, dobro (carimbo vermelho X2)',
} });

// ---------------------------------------------------------------- HERÓIS COM NOME (episódio longo; os heroi-* do ep. 1 ficam iguais)
// Cada um com um detalhe que se reconhece de longe: Brutos = armadura de ferro com ombreiras e capa amarela; Tina = capa azul
// comprida e a bolsinha de moedas no quadril (conta XP e ouro); Dênis = líder: faixa de couro no peito e o broche dourado da guilda.
const HEROIS_NOMES = {
  // Brutos: o tanque — armadura de ferro com ombreiras grandes e brasão no peito, escudo redondo de madeira no braço, careca de bigode (sem capa e sem curativo: ficavam bugados)
  'heroi-brutos': { cores: { pele: '#b07a54', cabelo: '#2a1e1a', bigode: '#2a1e1a', tronco: '#9aa2b0', calca: '#4a4a56', sapato: '#2a2420', capa: '#e8b030', cinto: '#5a3a22', escudo: '#8a5a2a', emblema: '#d8dce6' },
    cabelo: 'careca', bigode: true, cinto: true, corpo: 'largo', baixo: 'calca', sobrancelhaBrava: true, escudo: true },
  // Tina: a rápida — pernas longas, cachecol vermelho comprido que voa quando ela corre, brincos, adagas no cinto e a bolsinha de moedas
  'heroi-tina': { cores: { pele: '#d89a70', cabelo: '#1e1a24', tronco: '#4a5a3a', calca: '#3a2e24', sapato: '#2a1e14', cinto: '#2a1e14', cachecol: '#e8483a' },
    cabelo: 'rabo', cinto: true, baixo: 'calca', brincos: true, cachecol: true, pernasLongas: true },
  // Dênis: o líder — elmo de ferro com pluma vermelha, capa vermelha, faixa de couro e o broche dourado da guilda
  'heroi-denis': { cores: { pele: '#f0c4a0', cabelo: '#c8562a', tronco: '#2a4a8a', calca: '#2a2a3a', sapato: '#3a2418', capa: '#a82a3a', cinto: '#3a2216', faixa: '#6a4424', emblema: '#f0c840', chapeu: '#7a808e', aba: '#2a2a34', pluma: '#e83a3a' },
    cabelo: 'curto', chapeu: 'elmo', capa: true, cinto: true, faixa: true, emblema: true, baixo: 'calca', sobrancelhaBrava: true },
};
// acha a roupa do tronco pela cor (tons perto da cor base) e devolve a caixa dela
function caixaCor(q, alvo, tol = 46) {
  const [R, G, B] = [1, 3, 5].map((i) => parseInt(alvo.slice(i, i + 2), 16));
  let x0 = 1e9, y0 = 1e9, x1 = -1, y1 = -1;
  for (let yy = 0; yy < q.h; yy++) for (let x = 0; x < q.w; x++) { const i = (yy * q.w + x) * 4; if (!q.d[i + 3]) continue;
    if (Math.abs(q.d[i] - R) + Math.abs(q.d[i + 1] - G) + Math.abs(q.d[i + 2] - B) < tol) { x0 = Math.min(x0, x); y0 = Math.min(y0, yy); x1 = Math.max(x1, x); y1 = Math.max(y1, yy); } }
  return x1 < 0 ? null : { x0, y0, x1, y1 };
}
function enfeitar(nome, q, costas = false) {
  const c = HEROIS_NOMES[nome].cores, t = caixaCor(q, c.tronco);
  if (costas) {   // de costas: nada de brasão/adagas/bolsinha; o cachecol da Tina não desce pelas costas (virava um contorno vermelho)
    if (nome === 'heroi-tina' && t) for (let yy = t.y0 + 2; yy < q.h; yy++) for (let x = 0; x < q.w; x++) { const i = (yy * q.w + x) * 4;
      if (q.d[i + 3] && q.d[i] > 70 && q.d[i] > q.d[i + 1] * 1.6 && q.d[i] > q.d[i + 2] * 1.6) q.set(x, yy, c.tronco); }
    return q;
  }
  if (!t || t.y1 - t.y0 < 4 || t.x1 - t.x0 < 9) return q;   // de lado (andando) não enfeita: a caixa da roupa muda
  if (nome === 'heroi-brutos') {   // ombreiras de ferro (passam 1 px para fora dos ombros) e rebites no peito
    for (const [x, d] of [[t.x0 - 1, 1], [t.x1 - 2, -1]]) { q.ret(x, t.y0, 4, 3, '#6a707c'); q.ret(x, t.y0, 4, 1, '#d8dce6'); q.set(x + (d > 0 ? 1 : 2), t.y0 + 1, '#c8ccd8'); }
    const mx = (t.x0 + t.x1) >> 1; q.ret(mx - 1, t.y0 + 4, 3, 3, '#e8b030'); q.set(mx, t.y0 + 5, '#8a5a1a'); q.ret(t.x0 + 1, t.y0 + 8, t.x1 - t.x0 - 1, 1, '#6a707c');   // brasão dourado no peito e a junta da armadura
  } else if (nome === 'heroi-tina') {   // duas adagas no cinto e a bolsinha de moedas no quadril, com uma moeda aparecendo
    for (const ax of [t.x0 + 4, t.x0 + 6]) { q.ret(ax, t.y1 - 1, 1, 4, '#c8ccd8'); q.set(ax, t.y1 - 2, '#5a3a22'); }   // dentro do corpo, no cinto
    const bx = t.x1 - 5, by = t.y1 - 2; q.ret(bx, by, 4, 4, '#8a5a2a'); q.ret(bx, by, 4, 1, '#c8904a'); q.set(bx + 1, by - 1, '#f0d040'); q.set(bx + 2, by - 1, '#f8e880'); q.set(bx + 1, by + 2, '#f0d040');
  }
  return q;
}
function spriteHeroiNomeExp(nome) { return spriteHeroiNome(nome); }
function spriteHeroiNome(nome) {
  const s = pessoa(HEROIS_NOMES[nome]), costas = new Set(Object.entries(s.anims).filter(([k]) => k.includes('costas')).flatMap(([, a]) => a.q));
  s.quadros = s.quadros.map((q, i) => (q && q.d ? enfeitar(nome, q, costas.has(i)) : q)); return s;
}

// ---------------------------------------------------------------- FLORESTA MAIS VIVA (objetos de chão para a floresta-isekai)
// flores (tufo de capim com flores), samambaia, toco com musgo, tronco caído, pedra com musgo e o raio de sol (feixe de luz
// meio transparente que desce entre as árvores). Diorama: x/z = onde o objeto encosta no chão.
const FOLHA = ['#2e6a2a', '#4a8a34', '#6aac44', '#8ccc5a'];
function flores(cores = ['#f8e060', '#f8f4f0', '#e87aa8']) {
  const p = new Pix(22, 12);
  for (let k = 0; k < 9; k++) { const x = 2 + k * 2 + (k % 2), h = 3 + ((k * 5) % 4); for (let j = 0; j < h; j++) p.set(x + (j > 2 ? (k % 2 ? 1 : -1) : 0), 11 - j, FOLHA[(k + j) % 3]); }
  for (const [x, y, c] of [[4, 4, 0], [9, 2, 1], [14, 5, 2], [18, 3, 0], [11, 6, 2]]) { const cor = cores[c]; p.set(x, y, cor); p.set(x - 1, y + 1, cor); p.set(x + 1, y + 1, cor); p.set(x, y + 2, cor); p.set(x, y + 1, '#f0a020'); }
  return p.contorno('#1e3a18');
}
function samambaia() {
  const p = new Pix(26, 16);
  for (const [ang, comp] of [[-2.6, 11], [-2.0, 12], [-1.57, 10], [-1.1, 12], [-0.5, 11]]) for (let k = 0; k < comp; k++) {
    const curva = k * 0.06 * (ang < -1.57 ? -1 : 1), x = 13 + Math.cos(ang + curva) * k, y = 15 + Math.sin(ang + curva) * k * 0.9;
    p.set(x, y, FOLHA[1]); if (k > 2 && k % 2 === 0) { p.set(x - 1, y - 1, FOLHA[2]); p.set(x + 1, y - 1, FOLHA[3]); }
  }
  return p.contorno('#1e3a18');
}
function toco() {
  const p = new Pix(24, 20), M = ['#5a3a22', '#7a5434', '#9a6e44'];
  for (let y = 7; y < 19; y++) for (let x = 4; x < 20; x++) { const borda = (y > 15 && (x < 5 || x > 18)); p.set(x, y, Pix.tom(M, 0.7 - (x - 4) / 22 - (borda ? 0.2 : 0), x, y)); }
  p.ret(2, 17, 3, 2, M[1]); p.ret(19, 17, 3, 2, M[0]);                                          // raízes
  p.elipse(12, 7, 8, 3, (x, y, ex, ey) => (ex * ex + ey * ey > 0.75 ? '#c8a070' : ((Math.round(Math.hypot(ex * 8, ey * 3)) % 2) ? '#b08858' : '#d8b484')));   // anéis
  for (const [x, y] of [[5, 6], [6, 5], [7, 5], [16, 5], [17, 6], [18, 7], [4, 9], [19, 10]]) p.set(x, y, FOLHA[2]);      // musgo
  p.set(15, 12, '#e8483a'); p.set(16, 12, '#e8483a'); p.set(15, 13, '#f6ead0');                  // cogumelinho no tronco
  return p.contorno('#2a1a10');
}
function troncoCaido() {
  const p = new Pix(50, 16), M = ['#4a3020', '#6a4a2e', '#8a6440'];
  for (let y = 4; y < 14; y++) for (let x = 5; x < 46; x++) p.set(x, y, Pix.tom(M, 0.75 - (y - 4) * 0.06 + ((x * 3) % 7 === 0 ? -0.2 : 0), x, y));
  p.elipse(5, 9, 3, 5, (x, y, ex, ey) => ((Math.round(Math.hypot(ex * 3, ey * 5)) % 2) ? '#b08858' : '#d8b484'));
  for (let x = 8; x < 44; x++) if ((x * 7) % 5 < 3) { p.set(x, 4, FOLHA[2]); if (x % 3 === 0) p.set(x, 3, FOLHA[3]); }   // musgo em cima
  p.set(30, 3, '#f8e060'); p.set(36, 2, '#f8f4f0');
  return p.contorno('#2a1a10');
}
function pedraMusgo() {
  const p = new Pix(24, 14), PE = ['#5a6068', '#7a8088', '#9aa0a8'];
  p.elipse(12, 9, 10, 5.5, (x, y, ex, ey) => (y > 13 ? null : Pix.tom(PE, 0.8 - ey * 0.4 - ex * 0.3, x, y)));
  for (let x = 4; x < 18; x++) if ((x * 5) % 4 < 3) p.set(x, Math.round(9 - Math.sqrt(Math.max(0, 1 - ((x - 12) / 10) ** 2)) * 5.5) + 1, FOLHA[2]);
  return p.contorno('#2a2a30');
}
function raioLuz() {   // feixe de sol inclinado: pontilhado claro (transparência no estilo pixel), mais ralo perto do chão
  const W = 40, H = 96, p = new Pix(W, H);
  for (let y = 0; y < H; y++) { const x0 = Math.round(26 - y * 0.2), w = 7 + Math.round(y * 0.06), dens = y > H - 30 ? 4 : 2;
    for (let x = 0; x < w; x++) if ((x + y * (dens === 2 ? 1 : 3)) % dens === 0) p.set(x0 + x, y, x === 0 || x === w - 1 ? '#fffbe0' : '#fff2a8'); }
  for (const [x, y] of [[22, 30], [18, 52], [16, 70], [24, 44]]) p.set(x, y, '#ffffff');   // poeirinha brilhando
  return p;
}

registrarSprites({
  ...Object.fromEntries(Object.keys(HEROIS_NOMES).map((k) => [k, () => spriteHeroiNome(k)])),
  'flores-floresta': () => ({ quadros: [flores(), flores(['#f8f4f0', '#f8f4f0', '#9ad8ff'])], anims: { parado: { q: [0] }, brancas: { q: [1] } }, sombra: false }),
  samambaia: () => ({ quadros: [samambaia()], anims: { parado: { q: [0] } }, sombra: false }),
  'toco-musgo': () => ({ quadros: [toco()], anims: { parado: { q: [0] } }, sombra: true }),
  'tronco-caido': () => ({ quadros: [troncoCaido()], anims: { parado: { q: [0] } }, sombra: true }),
  'pedra-musgo': () => ({ quadros: [pedraMusgo()], anims: { parado: { q: [0] } }, sombra: true }),
  'raio-luz': () => ({ quadros: [raioLuz()], anims: { parado: { q: [0] } }, sombra: false }),
}, { grupo: 'Isekai (o cogumelo Davi)', status: 'protótipo', descricoes: {
  'heroi-brutos': 'Brutos, o grandão da guilda: armadura de ferro com ombreiras, capa amarela, careca de bigode',
  'heroi-tina': 'Tina, heroína rápida: capa azul comprida e bolsinha de moedas no quadril',
  'heroi-denis': 'Dênis, líder do grupo: faixa de couro no peito e broche dourado da guilda',
  'flores-floresta': 'tufo de capim com flores (floresta); estados parado (amarela/branca/rosa) e brancas',
  samambaia: 'samambaia (floresta)', 'toco-musgo': 'toco de árvore com musgo e um cogumelinho', 'tronco-caido': 'tronco caído com musgo',
  'pedra-musgo': 'pedra com musgo', 'raio-luz': 'feixe de sol meio transparente descendo entre as árvores (floresta)',
} });

// ---------------------------------------------------------------- PERGAMINHO EM CLOSE (cobre a tela; usar com "tela": true)
// O pergaminho da guilda aberto na frente da câmera (232x144, cabe no 16:9 com margem), desenhado como gravura antiga em tinta
// marrom com toques de vermelho. Estados (trocar na palavra forte da narração):
//   monstro — "O REI-MONSTRO": um cogumelo gigante de olhos vermelhos pisando na vila, gente correndo;
//   aceso   — o mesmo, com os olhos do monstro piscando em vermelho (camada que brilha);
//   caca    — "A CAÇADA": heróis com redes pegando cogumelos pequenos; embaixo, "PEGUE ANTES QUE CRESÇA".
const TINTA = '#4a2e1a', TINTA2 = '#6a4a2e', VERM = ['#7a1e12', '#a8321e', '#d0583a'];
function papelVelho(W, H) {
  const p = new Pix(W, H), PAP = ['#b89a6a', '#d2b888', '#e6d0a4', '#f0e0bc'];
  for (let y = 4; y < H - 4; y++) for (let x = 11; x < W - 11; x++) {
    const borda = Math.min(y - 4, H - 5 - y, x - 11, W - 12 - x), mancha = Math.sin(x * 0.11) * Math.cos(y * 0.13) + Math.sin((x + y) * 0.05);
    p.set(x, y, Pix.tom(PAP, 0.8 - (borda < 6 ? (6 - borda) * 0.07 : 0) - (mancha > 1.1 ? 0.2 : 0), x, y));
  }
  for (let y = 4; y < H - 4; y += 9) { p.set(11, y + 3, PAP[0]); p.set(W - 12, y + 6, PAP[0]); }   // borda gasta
  for (const x0 of [2, W - 12]) for (let y = 1; y < H - 1; y++) for (let x = 0; x < 10; x++) {          // rolos de madeira/papel
    const t = x / 9; p.set(x0 + x, y, Pix.tom(['#8a6a44', '#b8946a', '#dcc094'], 0.95 - Math.abs(t - 0.35) * 1.3, x0 + x, y));
  }
  for (const x0 of [2, W - 12]) { p.ret(x0 + 3, 0, 4, 1, '#6a4424'); p.ret(x0 + 3, H - 1, 4, 1, '#6a4424'); }
  return p;
}
const escP = (p, t, x, y, cor, e = 1) => desenharTexto({ fillStyle: cor, fillRect(px, py, w, h) { p.ret(Math.round(px), Math.round(py), w, h, this.fillStyle); } }, t, x, y, cor, e);
const centro = (p, t, y, cor, e = 1) => escP(p, t, Math.round((p.w - larguraTexto(t, e)) / 2), y, cor, e);
function casinha(p, x, base, w, h, torta = 0) {
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const xx = x + i + Math.round(j * torta * 0.2); if (i === 0 || i === w - 1 || j === 0) p.set(xx, base - j, TINTA); else if ((i + j) % 3 === 0) p.set(xx, base - j, TINTA2); }
  const tx = x + Math.round(h * torta * 0.2);
  for (let k = 0; k <= (w >> 1) + 1; k++) { p.set(tx - 1 + k, base - h - k * 0.8, TINTA); p.set(tx + w - k, base - h - k * 0.8, TINTA); }
  p.ret(x + (w >> 1) - 1, base - 4, 3, 4, TINTA);                                                         // porta
}
function gente(p, x, base, dir = 1) {   // bonequinho correndo, braços para cima
  p.set(x, base - 8, TINTA); p.set(x + 1, base - 8, TINTA); p.set(x, base - 7, TINTA); p.set(x + 1, base - 7, TINTA);
  for (let k = 0; k < 4; k++) p.set(x + (k > 1 ? dir : 0), base - 6 + k, TINTA);
  p.set(x - 1, base - 7, TINTA); p.set(x - 2, base - 8, TINTA); p.set(x + 2, base - 7, TINTA); p.set(x + 3, base - 8, TINTA);
  p.set(x - dir, base - 1, TINTA); p.set(x - dir * 2, base, TINTA); p.set(x + dir * 2, base - 1, TINTA); p.set(x + dir * 2, base, TINTA);
}
function pergaminhoHistoria(estado = 'monstro') {
  const W = 232, H = 144, p = papelVelho(W, H), b = new Pix(W, H), chao = 112;
  for (let x = 16; x < W - 16; x++) if ((x * 7) % 11 < 9) p.set(x, chao + 1, TINTA2);                    // chão
  if (estado === 'caca') {
    centro(p, 'A CAÇADA', 10, TINTA, 2);
    for (const [x, d] of [[54, 1], [112, 1], [168, -1]]) {   // heróis em silhueta com espada e rede
      p.circulo(x + 0.5, chao - 29, 4, TINTA);                                                             // cabeça
      for (let j = 0; j < 14; j++) { const w = 3 + Math.round(j * 0.25); p.ret(x - w + 1, chao - 24 + j, w * 2 - 1, 1, TINTA); }   // corpo
      for (let j = 0; j < 16; j++) p.ret(x - d * (4 + Math.round(j * 0.45)), chao - 24 + j, 2, 1, VERM[0]);                     // capa
      for (let k = 0; k < 10; k++) { p.set(x - 2 - Math.round(k * 0.3), chao - 10 + k, TINTA); p.set(x - 1 - Math.round(k * 0.3), chao - 10 + k, TINTA); p.set(x + 2 + Math.round(k * 0.4), chao - 10 + k, TINTA); p.set(x + 3 + Math.round(k * 0.4), chao - 10 + k, TINTA); }   // pernas abertas
      for (let k = 0; k < 14; k++) p.set(x + d * (5 + k), chao - 20 - k, '#8a8e9a');                     // espada erguida
      for (let k = 0; k < 10; k++) p.set(x - d * (5 + k), chao - 18 + k * 0.3, TINTA2);                   // cabo da rede
      const rx = x - d * 19, ry = chao - 13; p.elipse(rx, ry, 6, 6, (xx, yy) => (((xx + yy) % 3 === 0 || (xx - yy + 99) % 3 === 0) ? TINTA2 : undefined));
      p.elipse(rx, ry - 1, 4, 2.5, (xx, yy, ex, ey) => (ey < 0.3 ? VERM[1] : undefined));                   // cogumelo preso na rede
    }
    for (const [x, d] of [[84, -1], [140, 1], [196, 1], [30, -1]]) {   // cogumelos pequenos fugindo
      p.elipse(x, chao - 8, 5, 3.5, (xx, yy, ex, ey) => (yy > chao - 8 ? null : ey < -0.3 ? VERM[2] : VERM[1])); p.set(x - 1, chao - 10, '#f0e0bc');
      p.ret(x - 3, chao - 7, 7, 6, TINTA); p.ret(x - 2, chao - 7, 5, 5, '#fff6e0'); p.set(x - 1, chao - 6, TINTA); p.set(x + 1, chao - 6, TINTA); p.set(x, chao - 4, TINTA);
      p.set(x - 2, chao - 1, TINTA); p.set(x + 2, chao - 1, TINTA); p.set(x - 4 * d, chao - 4, TINTA2); p.set(x - 6 * d, chao - 4, TINTA2);   // risco de corrida
    }
    centro(p, 'PEGUE ANTES QUE CRESÇA.', 124, VERM[0]);
  } else {
    centro(p, 'O REI-MONSTRO', 10, TINTA, 2);
    // fumaça e casas da vila nos dois lados (as do meio esmagadas)
    for (const [x, y, r] of [[40, 50, 8], [52, 42, 6], [186, 46, 9], [176, 38, 5]]) p.circulo(x, y, r, (xx, yy, ex, ey) => ((xx + yy) % 2 ? TINTA2 : undefined));
    for (const [x, w, h, t] of [[20, 14, 14, 0], [38, 12, 11, 0], [64, 13, 8, -2], [150, 12, 9, 2], [176, 14, 13, 0], [196, 13, 15, 0]]) casinha(p, x, chao, w, h, t);
    for (const [x, d] of [[34, -1], [58, -1], [74, -1], [162, 1], [170, 1], [208, 1]]) gente(p, x, chao, d);
    // o monstro: chapéu enorme vermelho com bolinhas, caule com cara brava e dentes, pés esmagando
    const cx = 116, capY = 60;
    p.elipse(cx, capY, 46, 30, (x, y, ex, ey) => (y > capY ? null : Pix.tom([VERM[0], VERM[1], VERM[2]], 0.7 - ey * 0.45 - ex * 0.2, x, y)));
    for (let a = 0; a < 200; a++) { const t = Math.PI + (a / 200) * Math.PI; p.set(cx + Math.cos(t) * 46, capY + Math.sin(t) * 30, TINTA); }
    for (let x = cx - 46; x <= cx + 46; x++) { p.set(x, capY, TINTA); p.set(x, capY + 1, TINTA); }
    for (const [bx, by, r] of [[-26, -10, 6], [-4, -22, 7], [20, -12, 6], [34, -4, 4], [-38, -2, 3]]) p.circulo(cx + bx, capY + by, r, (x, y, ex, ey) => (ex + ey > 0.7 ? '#e6d0a4' : '#f6ead0'));
    for (let y = capY + 2; y < chao - 6; y++) { const w = 18 + Math.round((y - capY) * 0.08); for (let x = -w; x <= w; x++) p.set(cx + x, y, Math.abs(x) === w ? TINTA : (x + y) % 5 === 0 && x > 6 ? '#d2b888' : '#f0e0bc'); }
    for (const [ox, d] of [[-11, 1], [5, -1]]) {   // olhos bravos (vermelhos; no "aceso" brilham)
      for (let k = 0; k < 7; k++) p.set(cx + ox + k, capY + 10 + (d > 0 ? k * 0.4 : (6 - k) * 0.4), TINTA);
      for (let j = 0; j < 4; j++) for (let i = 0; i < 6; i++) { const c = estado === 'aceso' ? '#ff3a2a' : VERM[1]; p.set(cx + ox + i, capY + 13 + j, j === 0 && i === 2 ? '#ffd0a0' : c); if (estado === 'aceso') b.set(cx + ox + i, capY + 13 + j, j === 0 && i === 2 ? '#ffd0a0' : c); }
    }
    p.ret(cx - 13, capY + 24, 27, 10, '#2a1410');                                                          // boca
    for (let i = 0; i < 9; i++) { p.set(cx - 12 + i * 3, capY + 24, '#f6ead0'); p.set(cx - 11 + i * 3, capY + 25, '#f6ead0'); p.set(cx - 12 + i * 3, capY + 33, '#f6ead0'); p.set(cx - 11 + i * 3, capY + 32, '#f6ead0'); }
    for (const fx of [-24, 10]) { p.ret(cx + fx, chao - 7, 14, 7, '#f0e0bc'); p.ret(cx + fx, chao - 7, 14, 1, TINTA); p.ret(cx + fx, chao - 7, 1, 7, TINTA); p.ret(cx + fx + 13, chao - 7, 1, 7, TINTA); }
    for (const [x, y] of [[cx - 28, chao - 3], [cx - 30, chao - 6], [cx + 26, chao - 4], [cx + 29, chao - 7], [cx - 32, chao - 1]]) p.set(x, y, TINTA);   // estilhaços
    for (const [x, y, l] of [[cx - 54, capY - 8, 5], [cx + 50, capY - 6, 5], [cx - 50, capY + 14, 4], [cx + 48, capY + 18, 4]]) for (let k = 0; k < l; k++) p.set(x + (x < cx ? -k : k), y + k * 0.5, TINTA);   // traços de tremor
    centro(p, 'SE UM COGUMELO CRESCER, VIRA MONSTRO.', 124, VERM[0]);
  }
  return [p, b];
}
registrarSprites({
  'pergaminho-historia': () => { const est = ['monstro', 'aceso', 'caca'], par = est.map((e) => pergaminhoHistoria(e));
    return { quadros: par.map((x) => x[0]), brilho: par.map((x) => x[1]), sombra: false,
      anims: { parado: { q: [0] }, monstro: { q: [0] }, aceso: { q: [1, 0], fps: 3 }, caca: { q: [2] } } }; },
}, { grupo: 'Isekai (o cogumelo Davi)', status: 'protótipo', descricoes: {
  'pergaminho-historia': 'o pergaminho da guilda em CLOSE (use "tela": true + "escurecer"; 232x144, para o 16:9): monstro ("O REI-MONSTRO" pisando na vila), aceso (olhos vermelhos piscando), caca ("A CAÇADA", "PEGUE ANTES QUE CRESÇA")',
} });
