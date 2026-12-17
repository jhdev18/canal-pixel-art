// PROTÓTIPOS (aguardando aprovação) — série ISEKAI "E se você renascesse como o monstro mais fraco do jogo?":
//   cogumelo-davi (o Davi, cogumelo protagonista), cogumelo-comum (os outros cogumelos da floresta), goblin (o rival bruxo que anota tudo),
//   heróis aventureiros (3 variações + versões deitadas, dormindo), espada-heroi (vai na mão com "sobre") e chapeu-davi (o chapéu que voa).
//   Ações novas no motor: "golpe" (arco branco da espada) e "esporos" (nuvem colorida de esporos) — ver motor.js / particulas.js.
//   Estilo próprio (nada copiado de jogos): contorno escuro, poucas cores, rosto expressivo.
import { Pix } from '../pixel.js';
import { registrarSprites } from '../sprites.js';
import { adicionarExpressoes } from '../expressoes.js';
import { pessoaComSentado as pessoa } from './moradores.js';

const K = '#2a1a1a';

// ---------------------------------------------------------------- DAVI, o cogumelo (32x31)
// v3 (pedido do usuário: "mais parecido com os outros cogumelos", juntando as opções B e C, e MAIOR que eles para ter destaque):
// mesmo desenho dos cogumelos comuns (chapéu com bolinhas, caule claro, perninhas marrons), ~1,5 vez maior, chapéu mais alto,
// olhos grandes com brilho e bochechas rosadas. Muitas expressões (rostoTico).
// chapeu: 'normal' | 'sem' | 'grande'; perna: 'parado' | 'a' | 'b' | 'pulo'; face: expressão; dy: respiração; dx: tremor
const CHAPEU = { luz: '#ff8a6a', base: '#e8483a', sombra: '#a82a2a', bola: '#fff8ec', bolaSombra: '#e8d8c8' };
const CHAPEU_GRANDE = CHAPEU;   // o chapéu grande cresce mas NÃO muda de cor (o usuário achou que o Davi "mudava de cor" no fim com o dourado)
const CAULE = { luz: '#fff8e8', base: '#f6ead0', sombra: '#d8c4a0' };
function chapeuTico(p, cx, cy, grande, cores) {   // cy = centro do chapéu; a aba fica em cy + 1 (igual nos dois tamanhos)
  const k = grande ? 1.2 : 1, rx = 11.25 * k, ry = 9.5 * k;
  p.elipse(cx, cy, rx, ry, (x, y, dx, dy) => (y > cy + 1 ? null : Pix.tom([cores.sombra, cores.base, cores.luz], 0.75 - dy * 0.55 - dx * 0.25, x, y)));
  for (let x = Math.round(cx - rx + 1); x <= Math.round(cx + rx - 1); x++) p.set(x, Math.round(cy + 1), cores.sombra);   // aba de baixo
  for (const [bx, by, r] of [[-5.5, -2, 2], [0.5, -5.5, 2.3], [5.8, -2, 1.8], [-1.5, 0, 1]]) p.circulo(cx + bx * k, cy + by * k, r * k, (x, y, dx, dy) => (dx + dy > 0.6 ? cores.bolaSombra : cores.bola));
  return Math.round(cy + 1);
}
function rostoTico(p, cx, cy, e) {   // cy = linha dos olhos; olhos 2x2 em x -4..-3 e 3..4
  const set = (x, y, c) => p.set(Math.round(cx + x), Math.round(cy + y), c);
  const W = '#ffffff', B = '#5a2020', R = '#f08a8a', L = '#9ad8ff', LG = '#c84a5a';
  const OLHOS = [-4, 3];
  const olhos = (dx = 0, brilho = true, alto = 0) => { for (const ox of OLHOS) { for (let b = -1 - alto; b <= 1; b++) { set(ox + dx, b, K); set(ox + dx + 1, b, K); } if (brilho) set(ox + dx, -1 - alto, W); } };   // olhos 2x3 com brilho
  const fechados = () => { for (const ox of OLHOS) { set(ox - 1, 1, K); set(ox, 1, K); set(ox + 1, 1, K); set(ox + 2, 1, K); } };
  const arcos = () => { for (const ox of [-5, 3]) { set(ox, 1, K); set(ox + 1, 0, K); set(ox + 2, 1, K); } };   // ^ ^
  const boca = (pts, c = B) => pts.forEach(([x, y]) => set(x, y, c));
  const bochechas = (forte) => { for (const x of [-6, -5, 5, 6]) { set(x, 2, R); if (forte) set(x, 3, R); } };
  let boch = true;
  switch (e) {
    case 'feliz': arcos(); boca([[-2, 3], [-1, 4], [0, 4], [1, 4], [2, 3]]); break;
    case 'rindo': arcos(); boca([[-2, 3], [-1, 3], [0, 3], [1, 3], [2, 3], [-1, 4], [0, 4], [1, 4]]); boca([[0, 4]], LG); break;
    case 'triste': olhos(); set(-5, -2, K); set(-4, -2, K); set(4, -2, K); set(5, -2, K); set(-3, -3, K); set(3, -3, K); set(-4, 2, L); boca([[-1, 4], [0, 3], [1, 4], [-2, 5], [2, 5]]); boch = false; break;
    case 'chorando': fechados(); for (const y of [2, 3, 4]) { set(-4, y, L); set(4, y, L); } set(-3, -2, K); set(3, -2, K); boca([[-1, 3], [0, 3], [1, 3], [-1, 4], [0, 4], [1, 4]]); boca([[0, 4]], LG); boch = false; break;
    case 'bravo': olhos(0, false); boca([[-5, -2], [-4, -2], [-3, -1], [5, -2], [4, -2], [3, -1]], K); boca([[-1, 3], [0, 3], [1, 3], [-2, 4], [2, 4]]); boch = false; break;
    case 'surpreso': olhos(0, true, 1); boca([[-4, -4], [-3, -4], [3, -4], [4, -4]], K); boca([[0, 3], [0, 4], [-1, 3], [-1, 4]]); boch = false; break;
    case 'assustado':   // olhos brancos grandes com pupila pequena, boca tremida e gota de suor
      for (const ox of OLHOS) { for (let a = -1; a <= 2; a++) for (let b = -1; b <= 1; b++) if (!((a === -1 || a === 2) && b !== 0)) set(ox + a, b, W); set(ox + (ox < 0 ? 1 : 0), 0, K); }
      boca([[-2, 4], [-1, 3], [0, 4], [1, 3], [2, 4]]); set(-7, -1, L); set(-7, 0, L); boch = false; break;
    case 'envergonhado': arcos(); boca([[-1, 4], [0, 4], [1, 4]]); bochechas(true); boch = false; break;
    case 'pensativo': olhos(1, false); boca([[3, -2], [4, -3], [5, -3]], K); boca([[0, 4], [1, 4], [2, 3]]); break;
    case 'inspira': for (const ox of OLHOS) { set(ox, 1, K); set(ox + 1, 1, K); set(ox, 0, K); set(ox + 1, 0, K); set(ox - 1, 0, K); set(ox + 2, 0, K); } boca([[0, 4]]); break;   // "ah... ah..."
    case 'espirro': boca([[-5, -1], [-4, 0], [-3, 0], [-5, 1], [5, -1], [4, 0], [3, 0], [5, 1]], K); boca([[-1, 3], [0, 3], [1, 3], [-1, 4], [0, 4], [1, 4], [-1, 5], [0, 5], [1, 5]]); break;   // > < e boca aberta
    case 'dormindo': fechados(); boca([[0, 4]]); break;
    case 'nenhum': return;   // corpo sem rosto (o rosto é desenhado em pé depois de deitar)
    default: olhos(); boca([[-1, 3], [0, 4], [1, 3]]);                                   // neutro: sorrisinho
  }
  if (boch) bochechas(false);
}
// rosto pequeno para o Davi DEITADO (o caule deitado é estreito: olhos mais juntos, sem bochecha)
function rostoDeitado(p, cx, cy, e) {
  const set = (x, y, c = K) => p.set(cx + x, cy + y, c), W = '#ffffff', B = '#5a2020';
  if (e === 'dormindo') { for (const x of [-3, -2, 2, 3]) set(x, 0); set(0, 3, B); return; }
  if (e === 'assustado') { for (const ox of [-3, 2]) { set(ox, -1, W); set(ox + 1, -1, W); set(ox, 0, W); set(ox + 1, 0, W); set(ox + (ox < 0 ? 1 : 0), 0); } set(-1, 3, B); set(0, 2, B); set(1, 3, B); return; }
  for (const ox of [-3, 2]) { set(ox, -1); set(ox + 1, -1); set(ox, 0); set(ox + 1, 0); set(ox, -1, W); }   // olhos 2x2 com brilho
  if (e === 'surpreso') { set(0, 2, B); set(0, 3, B); set(-1, 2, B); set(-1, 3, B); } else { set(-1, 2, B); set(0, 3, B); set(1, 2, B); }
}
// caído DE COSTAS (substitui o "deitado de lado" com o corpo girado, que o usuário achou estranho): o chapéu fica no chão,
// achatado, atrás; o caule fica por cima, de frente para a câmera, com o rosto normal; as perninhas apontam para o alto.
// perna: 'parado' | 'a' (uma perninha mexe) | 'mole' (dormindo: pernas caídas para os lados). Retorna o Pix já com contorno.
export function deCostas({ W = 32, H = 31, r = 6.75, rx = 13, cores = CHAPEU, rosto, perna = 'parado', broto = false } = {}) {
  const p = new Pix(W, H), cx = W >> 1, chao = H - 2;
  const hy = chao - 4.5;                                   // centro do chapéu achatado no chão
  p.elipse(cx, hy, rx, 5.2, (x, y, ex, ey) => Pix.tom([cores.sombra, cores.base, cores.luz], 0.75 - ey * 0.5 - ex * 0.2, x, y));
  for (const [bx, by] of [[-0.75, -0.2], [0.68, -0.1], [-0.5, 0.5], [0.45, 0.55]]) { const x = Math.round(cx + bx * rx), y = Math.round(hy + by * 5); p.set(x, y, cores.bola); p.set(x + 1, y, cores.bola); }
  if (broto) { const x = Math.round(cx - rx + 1), y = Math.round(hy); p.set(x - 1, y, '#3a6a2a'); p.set(x - 2, y - 1, '#7ac850'); p.set(x - 2, y + 1, '#5aa840'); p.set(x - 3, y, '#9ae070'); }
  const sy = chao - r - 0.5;                               // caule por cima do chapéu, encostando no chão
  const LEG = '#6e4e34';                                   // perninhas para o alto, saindo de trás do caule
  const pes = perna === 'mole' ? [[-4, -3, -2], [3, 3, -2]] : perna === 'a' ? [[-4, -1, -4], [3, 2, -2]] : [[-4, -1, -4], [3, 1, -4]];
  for (const [px, inc, alt] of pes) {
    const x0 = cx + px, yTopo = Math.round(sy - r) + 3;
    for (let k = 0; k <= -alt; k++) p.set(x0 + Math.round(inc * k / -alt), yTopo - k, LEG);
    p.elipse(x0 + inc + 0.5, yTopo + alt - 0.5, 1.6, 1.2, (xx, yy, ex, ey) => (ey < -0.2 && ex < 0.2 ? '#8a5a3a' : '#5a3424'));
  }
  p.elipse(cx, sy, r, r, (x, y, ex) => Pix.tom([CAULE.sombra, CAULE.base, CAULE.luz], 0.8 - ex * 0.3, x, y));
  rosto(p, cx, Math.round(sy - 0.5));
  return p.contorno(K);
}
// ---------------------------------------------------------------- utilidades: girar / deitar / inclinar um quadro pronto
export function girar(q, voltas = 1) {   // gira de 90 em 90 graus (sentido horário) num quadro quadrado (o centro não pula)
  const L = Math.max(q.w, q.h), o = new Pix(L, L), ox = (L - q.w) >> 1, oy = L - q.h;
  for (let y = 0; y < q.h; y++) for (let x = 0; x < q.w; x++) { const i = (y * q.w + x) * 4; if (!q.d[i + 3]) continue;
    let X = x + ox, Y = y + oy; for (let k = 0; k < ((voltas % 4) + 4) % 4; k++) [X, Y] = [L - 1 - Y, X];
    o.set(X, Y, [q.d[i], q.d[i + 1], q.d[i + 2]]); }
  return o;
}
export function deitar(q, voltas = 1) {   // gira e corta o vazio de baixo, para o corpo encostar no chão
  const r = girar(q, voltas); let base = r.h - 1;
  while (base > 0 && ![...Array(r.w).keys()].some((x) => r.d[(base * r.w + x) * 4 + 3])) base--;
  let topo = 0; while (topo < base && ![...Array(r.w).keys()].some((x) => r.d[(topo * r.w + x) * 4 + 3])) topo++;   // e o vazio de cima
  const t = new Pix(r.w, base - topo + 1); t.d.set(r.d.subarray(topo * r.w * 4, (base + 1) * r.w * 4)); return t;
}
// deitar SEM girar o rosto (pedido do usuário: o cogumelo deitado de lado ficava estranho com os olhos em pé de lado):
// gira o corpo sem rosto e cola o rosto (a diferença entre os dois quadros) em pé, no lugar para onde o caule foi.
export function deitarComRosto(comRosto, semRosto, voltas = 1, { desloca = 2, tirar = [], desenhar = null } = {}) {   // desenhar(p, x, y): rosto próprio, menor (cabe no caule deitado)   // desloca: px para longe do chapéu; tirar: cores do rosto que não cabem (bochecha, suor)
  const rosto = []; let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  for (let y = 0; y < comRosto.h; y++) for (let x = 0; x < comRosto.w; x++) {
    const i = (y * comRosto.w + x) * 4, a = comRosto.d, b = semRosto.d;
    const hex = '#' + [a[i], a[i + 1], a[i + 2]].map((v) => v.toString(16).padStart(2, '0')).join('');
    if (a[i + 3] && (a[i] !== b[i] || a[i + 1] !== b[i + 1] || a[i + 2] !== b[i + 2] || !b[i + 3]) && !tirar.includes(hex)) { rosto.push([x, y, a[i], a[i + 1], a[i + 2]]); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  }
  const r = girar(semRosto, voltas), L = r.w, ox = (L - semRosto.w) >> 1, oy = L - semRosto.h;
  if (rosto.length) {
    const fx = (x0 + x1) / 2, fy = (y0 + y1) / 2; let X = fx + ox, Y = fy + oy;
    let dX = 0, dY = desloca;   // "para baixo" no quadro em pé = para longe do chapéu
    for (let k = 0; k < ((voltas % 4) + 4) % 4; k++) { [X, Y] = [L - 1 - Y, X]; [dX, dY] = [-dY, dX]; }
    X += dX; Y += dY;
    if (desenhar) { desenhar(r, Math.round(X), Math.round(Y)); return cortarVazio(r); }
    for (const [x, y, R, G, B] of rosto) r.set(Math.round(x - fx + X), Math.round(y - fy + Y), [R, G, B]);
  }
  return cortarVazio(r);
}
function cortarVazio(r) {   // corta as linhas vazias de cima e de baixo (o corpo encosta no chão)
  let base = r.h - 1; while (base > 0 && ![...Array(r.w).keys()].some((x) => r.d[(base * r.w + x) * 4 + 3])) base--;
  let topo = 0; while (topo < base && ![...Array(r.w).keys()].some((x) => r.d[(topo * r.w + x) * 4 + 3])) topo++;
  const t = new Pix(r.w, base - topo + 1); t.d.set(r.d.subarray(topo * r.w * 4, (base + 1) * r.w * 4)); return t;
}
export function inclinar(q, k) {   // o topo vai k px para o lado (o pé fica parado): empurrar, fazer força
  const o = new Pix(q.w + Math.abs(k), q.h);
  for (let y = 0; y < q.h; y++) { const d = Math.round(k * (1 - y / (q.h - 1))) + (k < 0 ? -k : 0);
    for (let x = 0; x < q.w; x++) { const i = (y * q.w + x) * 4; if (q.d[i + 3]) o.set(x + d, y, [q.d[i], q.d[i + 1], q.d[i + 2]]); } }
  return o;
}

function tico({ chapeu = 'normal', perna = 'parado', face = 'normal', dy = 0, dx = 0, curva = 0 } = {}) {
  const W = 32, H = 31, p = new Pix(W, H), cx = 16 + dx, oy = dy + (perna === 'pulo' ? -1 : 0);
  const cy = 13 + oy, r = 6.75, sy = cy + r + 0.5;   // centro do chapéu e do caule
  p.elipse(cx, sy, r, r, (x, y, ex, ey) => Pix.tom([CAULE.sombra, CAULE.base, CAULE.luz], 0.8 - ex * 0.3, x, y));
  // pernas "H" (escolhidas pelo usuário): perninha fina e comprida com sapatinho redondo. Andando, as pernas BALANÇAM
  // (uma vai para a frente erguida, a outra para trás), em vez de só subir e descer. [x do quadril, pé erguido, balanço]
  // pernas retas, embaixo do corpo, com o sapatinho de frente (centrado na perna, nada virado para o lado); andando, um pé sobe reto
  const pes = { parado: [[-3, 0], [2, 0]], a: [[-3, 0], [2, -1]], b: [[-3, -1], [2, 0]], pulo: [[-3, 1], [2, 1]] }[perna];
  const y0 = Math.round(sy + r - 0.5);
  for (const [px, ergue] of pes) {
    const xq = cx + px, pe = y0 + 1 + ergue;   // perninha curta (pedido do usuário: menores)
    p.ret(xq, y0 - 1, 1, pe - (y0 - 1), '#6e4e34');
    p.elipse(xq + 0.5, pe + 0.2, 1.6, 1.2, (xx, yy, ex, ey) => (ey < -0.2 && ex < 0.2 ? '#8a5a3a' : '#5a3424'));
  }
  if (curva) {   // reverência: o rosto abaixa um pouco e o chapéu tomba para a frente, cobrindo os olhos
    rostoTico(p, cx, Math.round(sy - 1.5) + 1, face);
    chapeuTico(p, cx, cy + curva, false, CHAPEU);
    return p.contorno(K);
  }
  if (chapeu === 'sem') {   // careca: topo do caule à mostra (cômico)
    p.elipse(cx, sy - r + 1.5, 6, 2.6, (x, y, ex, ey) => (ey < -0.2 ? CAULE.luz : CAULE.base));
    p.set(cx - 1, Math.round(sy - r), CAULE.sombra); p.set(cx + 1, Math.round(sy - r), CAULE.sombra);
  } else chapeuTico(p, cx, cy, chapeu === 'grande', chapeu === 'grande' ? CHAPEU_GRANDE : CHAPEU);
  rostoTico(p, cx, Math.round(sy - 1.5), face);
  return p.contorno(K);
}
function spriteTico() {
  const quadros = [], anims = {};
  const add = (op) => { quadros.push(tico(op)); return quadros.length - 1; };
  const grupo = (nome, chapeu, face) => {
    const n0 = add({ chapeu, face }), n1 = add({ chapeu, face, dy: 1 });
    const a = add({ chapeu, face, perna: 'a' }), b = add({ chapeu, face, perna: 'b', dy: 1 });
    const pre = nome ? nome + '-' : '';
    anims[nome || 'parado'] = { q: [n0, n0, n1, n1], fps: 3 };
    anims[pre + 'andando'] = { q: [a, n0, b, n0], fps: 8 };
    anims[pre + 'correndo'] = { q: [a, n1, b, n1], fps: 14 };
    if (nome) anims[pre + 'pulando'] = { q: [add({ chapeu, face, perna: 'pulo' })], fps: 1 };   // o pulo mantém o chapéu/rosto do estado
  };
  grupo('', 'normal', 'normal');
  anims.pulando = { q: [add({ perna: 'pulo' })], fps: 1 };
  grupo('assustado', 'normal', 'assustado');
  anims.tremendo = { q: [add({ face: 'assustado', dx: -1 }), add({ face: 'assustado', dx: 1 })], fps: 16 };
  grupo('sem-chapeu', 'sem', 'assustado');
  anims['sem-chapeu-tremendo'] = { q: [add({ chapeu: 'sem', face: 'assustado', dx: -1 }), add({ chapeu: 'sem', face: 'assustado', dx: 1 })], fps: 16 };
  anims['sem-chapeu-inspira'] = { q: [add({ chapeu: 'sem', face: 'inspira', dy: -1 })], fps: 1 };
  anims['sem-chapeu-espirro'] = { q: [add({ chapeu: 'sem', face: 'espirro', dy: 1 })], fps: 1 };
  anims['espirro-antes'] = { q: [add({ face: 'inspira', dy: -1 })], fps: 1 };   // ação "espirrar" (com chapéu)
  anims.espirro = { q: [add({ face: 'espirro', dy: 1 })], fps: 1 };
  grupo('feliz', 'normal', 'feliz');
  // leva 3 (longo): acordar deitado no chão, rolar toco abaixo, caído de lado, reverência e empurrar a rede com a cabeça
  // deitado / caído de lado: o corpo INTEIRO gira, com o rosto junto (pedido do usuário: o rosto acompanha o corpo, de lado);
  // a queda tomba aos poucos. (deCostas fica guardado como alternativa.)
  const costas = (face, perna = 'parado', voltas = 1) => { quadros.push(deitar(tico({ face, perna: perna === 'mole' ? 'parado' : perna }), voltas)); return quadros.length - 1; };
  const tomba = (face, k) => { quadros.push(inclinar(tico({ face }), k)); return quadros.length - 1; };
  anims.deitado = { q: [costas('dormindo', 'parado', 3), costas('dormindo', 'parado', 3), costas('dormindo', 'a', 3)], fps: 2 };
  const acorda = [costas('dormindo', 'parado', 3), costas('normal', 'parado', 3), costas('surpreso', 'a', 3)];
  anims['deitado-acordando'] = { q: [acorda[0], acorda[0], acorda[1], acorda[0], acorda[1], acorda[1], acorda[2]], fps: 4, unica: true };
  const rola = [0, 1, 2, 3].map((k) => { const n = add({ face: 'assustado' }); quadros[n] = girar(quadros[n], k); return n; });
  anims.rolando = { q: rola, fps: 12 };
  const caido = costas('assustado');
  anims['caido-lado'] = { q: [caido, caido, caido, costas('assustado', 'a')], fps: 4 };   // no chão, uma perninha mexendo
  anims['caindo-lado'] = { q: [tomba('assustado', 3), tomba('assustado', 7), caido], fps: 10, unica: true };
  anims.reverencia = { q: [add({ face: 'feliz' }), add({ face: 'feliz', curva: 3 }), add({ face: 'feliz', curva: 5 })], fps: 5, unica: true };
  const emp = [add({ face: 'bravo' }), add({ face: 'bravo', perna: 'a' }), add({ face: 'bravo', perna: 'b' })]; emp.forEach((n, i) => { quadros[n] = inclinar(quadros[n], i ? 4 : 3); });
  anims.empurrar = { q: [emp[0], emp[1], emp[0], emp[2]], fps: 6 };
  { const e2 = [add({ chapeu: 'sem', face: 'bravo' }), add({ chapeu: 'sem', face: 'bravo', perna: 'a' }), add({ chapeu: 'sem', face: 'bravo', perna: 'b' })]; e2.forEach((n, i) => { quadros[n] = inclinar(quadros[n], i ? 4 : 3); });
    anims['sem-chapeu-empurrar'] = { q: [e2[0], e2[1], e2[0], e2[2]], fps: 6 }; }   // abrir as redes com a cabeça SEM o chapéu (o chapéu está com o Beto)
  grupo('grande', 'grande', 'feliz');
  const s = { quadros, anims, sombra: true, personagem: true };
  adicionarExpressoes(s, (e) => [tico({ face: e }), tico({ face: e, dy: 1 })]);
  // expressões também de chapéu grande e sem chapéu (estado + "rosto-x": o motor usa "<estado>-rosto-<x>")
  for (const e of ROSTOS_DAVI) {
    anims['feliz-rosto-' + e] = anims['assustado-rosto-' + e] = anims['rosto-' + e];
    for (const [estado, chapeu] of [['grande', 'grande'], ['sem-chapeu', 'sem']]) anims[estado + '-rosto-' + e] = { q: [add({ chapeu, face: e }), add({ chapeu, face: e, dy: 1 })].flatMap((n) => [n, n]), fps: 2 };
  }
  return s;
}
const ROSTOS_DAVI = ['feliz', 'rindo', 'triste', 'chorando', 'bravo', 'surpreso', 'assustado', 'envergonhado', 'pensativo'];

// ---------------------------------------------------------------- cogumelo comum (os da floresta, 18x20)
function cogumeloComum({ perna = 'parado', dy = 0, cor = 0, dx = 0, abaixado = false, medo = false } = {}) {
  const W = 18, H = 20, p = new Pix(W, H), cx = 9 + dx;
  if (abaixado) dy += 3;   // escondido: chapéu quase no chão, pernas dobradas
  const pal = [{ luz: '#e0a060', base: '#b8743a', sombra: '#7a4a24', bola: '#f6e4c0', bolaSombra: '#d8c4a0' },
    { luz: '#c8a0e0', base: '#9a6ab8', sombra: '#5a3a7a', bola: '#f0e4f8', bolaSombra: '#d0c0e0' },
    { luz: '#a0d080', base: '#6aa850', sombra: '#3a6a2a', bola: '#f0f8e0', bolaSombra: '#d0e0c0' }][cor];
  p.elipse(cx, 13 + dy, 4.5, 4.5, (x, y, ex, ey) => Pix.tom([CAULE.sombra, CAULE.base, CAULE.luz], 0.8 - ex * 0.3, x, y));
  const pernas = { parado: [[-2.5, 0], [1.5, 0]], a: [[-2.5, -1], [1.5, 0]], b: [[-2.5, 0], [1.5, -1]] }[perna];
  if (!abaixado) for (const [px, py] of pernas) p.ret(cx + px, 17 + py + dy, 1.6, 2, '#8a6a4a');
  const cy = 6 + dy;
  p.elipse(cx, cy, 7.5, 5.5, (x, y, ex, ey) => (y > cy + 1 ? null : Pix.tom([pal.sombra, pal.base, pal.luz], 0.75 - ey * 0.55 - ex * 0.25, x, y)));
  for (const [bx, by, r] of [[-3.5, -1, 1.3], [0.5, -3, 1.5], [3.8, -1, 1.2]]) p.circulo(cx + bx, cy + by, r, pal.bola);
  for (let x = cx - 6; x <= cx + 6; x++) p.set(x, cy + 1, pal.sombra);
  p.set(cx - 2, 12 + dy, K); p.set(cx + 2, 12 + dy, K); p.set(cx, 14 + dy, '#5a2020');   // rostinho bobo
  if (medo) { p.set(cx - 1, 14 + dy, '#5a2020'); p.set(cx + 1, 14 + dy, '#5a2020'); p.set(cx + 4, 11 + dy, '#9ad8ff'); }   // boca tremida e gota
  return p.contorno(K);
}
function spriteCogumeloComum(cor) {
  const quadros = [0, 1, 2, 3].map((k) => cogumeloComum({ cor, dy: k === 1 ? 1 : 0, perna: k === 2 ? 'a' : k === 3 ? 'b' : 'parado' }));
  quadros.push(cogumeloComum({ cor, medo: true, dx: -1 }), cogumeloComum({ cor, medo: true, dx: 1 }), cogumeloComum({ cor, abaixado: true }),
    cogumeloComum({ cor, abaixado: true, medo: true, dx: -1 }), cogumeloComum({ cor, abaixado: true, medo: true, dx: 1 }));
  return { quadros, anims: { parado: { q: [0, 0, 1, 1], fps: 3 }, andando: { q: [2, 0, 3, 0], fps: 8 }, correndo: { q: [2, 0, 3, 0], fps: 14 }, pulando: { q: [2], fps: 1 },
    tremendo: { q: [4, 5], fps: 16 }, abaixado: { q: [6], fps: 1 }, 'abaixado-tremendo': { q: [7, 8], fps: 16 } }, sombra: true, personagem: true };
}

// ---------------------------------------------------------------- GOBLIN BRUXO, o rival da série (30x48)
// Pedido do usuário: o goblin tem algo especial — é um BRUXO (necromante): chapéu pontudo de aba larga, manto roxo com estrelinhas,
// olhos verdes que brilham, livro de feitiços (grimório roxo com runa verde) na mão esquerda e cajado com uma caveirinha e chama verde
// na direita. Ele "anota" no grimório o que vê. Estados: parado (anotando: a página vira), anotando, feliz, rindo, alerta,
// conjurar (cajado erguido, chama e olhos acesos mais fortes), andando/correndo. A chama e os olhos ficam na camada que brilha.
const MANTO = ['#2a1a3e', '#3e2858', '#563878'], VERDE_MAGIA = ['#c8ffd8', '#7af0a0', '#2ec870'];
// goblinMago: o 1º desenho de bruxo (chapéu de mago e manto roxo estrelado) — o usuário gostou da ideia para PERSONAGENS FUTUROS (sprite goblin-mago).
function goblinMago({ pagina = 0, face = 'normal', perna = 'parado', dy = 0, conjurar = false, chama = 0 } = {}) {
  // O = espaço em cima para o chapéu pontudo de bruxo (o desenho do corpo é o mesmo, descido O px)
  const O = 10, W = 30, H = 48, p = new Pix(W, H), b = new Pix(W, H), cx = 13, G = ['#4a7a2a', '#6aa83a', '#8ac850'], y0 = 2 + dy + O;
  // cajado (atrás do corpo, na mão direita): erguido quando conjura
  const sx = cx + 9, topo = conjurar ? y0 - 1 : y0 + 4;
  p.ret(sx, topo + 5, 1, 34 + O - topo - 5 + (conjurar ? -3 : 0), '#5a3a22'); p.ret(sx + 1, topo + 5, 1, 30 + O - topo, '#3a2414');
  p.elipse(sx + 0.5, topo + 3, 2.4, 2.2, '#e8e0c8'); p.set(sx - 1, topo + 3, '#2a1a1a'); p.set(sx + 1, topo + 3, '#2a1a1a'); p.ret(sx - 1, topo + 5, 3, 1, '#c8c0a8');   // caveirinha
  const ch = conjurar ? 4 : 2 + chama;                                                                                               // chama verde em cima
  for (let k = 0; k < ch + 2; k++) { const w = Math.max(0, Math.round((ch + 2 - k) * 0.6)); for (let x = -w; x <= w; x++) { const c = k < 1 ? VERDE_MAGIA[2] : x === 0 && k < ch ? VERDE_MAGIA[0] : VERDE_MAGIA[1]; p.set(sx + x, topo - k, c); b.set(sx + x, topo - k, c); } }
  // pernas e pés (aparecem embaixo do manto)
  const pernas = { parado: [[-4, 0], [2, 0]], a: [[-4, -1], [2, 0]], b: [[-4, 0], [2, -1]] }[perna];
  for (const [px, py] of pernas) { p.ret(cx + px, 31 + O + py + dy, 3, 4, G[0]); p.ret(cx + px - 1, 34 + O + py + dy, 4, 2, '#2a1a14'); }
  // manto de bruxo roxo, comprido, com barra verde e estrelinhas
  for (let y = 18; y < 33; y++) { const w = 5 + Math.round((y - 18) * 0.35); for (let x = -w; x <= w; x++) p.set(cx + x, y + dy + O, Pix.tom(MANTO, 0.75 - (x / w) * 0.3 - (y - 18) * 0.02, cx + x, y)); }
  for (let x = -10; x <= 10; x++) if (p.opaco(cx + x, 32 + dy + O)) p.set(cx + x, 32 + dy + O, '#2ec870');
  for (const [x, y] of [[-3, 22], [3, 25], [-5, 28], [4, 30], [0, 27]]) { p.set(cx + x, y + dy + O, '#f8e070'); }
  p.ret(cx - 1, 19 + dy + O, 2, 12, '#1e1230');
  // braços: grimório (esquerda) e mão no cajado (direita)
  p.ret(cx - 8, 21 + dy + O, 3, 6, MANTO[1]); p.ret(cx + 6, 21 + dy + O, 3, 6, MANTO[1]); p.ret(cx + 7, 27 + dy + O, 3, 2, G[1]);
  const lx = cx - 13, ly = 22 + dy + O;
  p.ret(lx, ly, 7, 8, '#4a2a6a'); p.ret(lx, ly, 7, 1, '#6a4a8a'); p.ret(lx + 6, ly, 1, 8, '#2a1a3e');                               // grimório
  p.ret(lx + 1, ly + 1, 5, 6, '#e8dcc0'); p.ret(lx + 3, ly + 1, 1, 6, '#b8a888');                                                    // páginas abertas
  for (const [x, y] of [[lx + 2, ly + 3], [lx + 4, ly + 2], [lx + 4, ly + 4]]) { p.set(x, y, '#2ec870'); b.set(x, y, '#2ec870'); }       // runas que brilham
  if (pagina) { p.ret(lx + 3, ly - 1, 3, 4, '#f4ecd8'); }                                                                          // a página virando
  // cabeça, orelhas pontudas e nariz comprido
  const hy = 10 + dy + O;
  p.elipse(cx, hy + 1, 7, 6.5, (x, y, ex, ey) => Pix.tom(G, 0.75 - ex * 0.3 - ey * 0.35, x, y));
  for (const s2 of [-1, 1]) for (let k = 0; k < 7; k++) { const x = cx + s2 * (7 + k), y = hy + 1 - Math.round(k * 0.55); p.set(x, y, G[1]); p.set(x, y + 1, k < 4 ? G[1] : G[0]); if (k < 3) p.set(x, y + 2, G[0]); }
  p.ret(cx - 1, hy + 2, 2, 4, G[0]); p.set(cx, hy + 6, G[0]);
  // CHAPÉU DE BRUXO: aba larga e cone alto, torto para trás, com fita verde e estrelinha
  const aba = hy - 4;
  p.elipse(cx, aba, 11, 2.6, (x, y, ex, ey) => (ey < -0.1 ? MANTO[2] : MANTO[0]));
  for (let k = 0; k < 16; k++) { const w = Math.max(0, Math.round(6.5 - k * 0.42)), dx = Math.round(k > 9 ? (k - 9) * 0.8 : 0); for (let x = -w; x <= w; x++) p.set(cx + x + dx, aba - 1 - k, Pix.tom(MANTO, 0.8 - (x / Math.max(1, w)) * 0.35, cx + x, aba - k)); }
  for (let x = -6; x <= 6; x++) { p.set(cx + x, aba - 2, '#2ec870'); p.set(cx + x, aba - 3, '#1e9a50'); }                          // fita verde
  for (const [x, y] of [[-2, -7], [2, -10], [-1, -12]]) p.set(cx + x, aba + y, '#f8e070');                                          // estrelinhas no chapéu
  // olhos verdes que brilham (sem pupila preta quando conjura)
  const olhos = (grande) => { for (const ox of [-5, 2]) { p.ret(cx + ox, hy - 1 - (grande ? 1 : 0), 3, grande ? 3 : 2, VERDE_MAGIA[1]); b.ret(cx + ox, hy - 1 - (grande ? 1 : 0), 3, grande ? 3 : 2, VERDE_MAGIA[1]); if (!conjurar) p.set(cx + ox + 1, hy, '#0e2a14'); } };
  olhos(face === 'alerta' || conjurar);
  if (face === 'rindo' || conjurar) { for (let x = -4; x <= 4; x++) p.set(cx + x, hy + 7 - (Math.abs(x) > 2 ? 1 : 0), K); for (const x of [-2, 0, 2]) p.set(cx + x, hy + 6, '#ffffff'); }
  else if (face === 'alerta') { p.ret(cx - 1, hy + 6, 3, 2, K); }
  else { for (let x = -3; x <= 4; x++) p.set(cx + x, hy + 7 - (x > 1 ? 1 : 0), K); p.set(cx + 2, hy + 7, '#ffffff'); }              // sorriso torto com um dente
  p.contorno('#140a1e');
  return [p, b];
}
// GOBLIN BRUXO DAS TREVAS (o rival do Davi; pedido do usuário: "algo mais ameaçador", sem o manto roxo): capuz pontudo preto com o rosto
// na sombra (só os olhos verdes acesos e o sorriso de dentes pontudos aparecem), manto preto rasgado em tiras, colar de ossinhos,
// grimório preto com runas verdes e cajado retorcido com uma caveira de olhos verdes e chama verde; fumaça escura nos pés.
const TREVAS = ['#0c0c10', '#18181f', '#26262f'], PELE_TREVAS = ['#2a4419', '#3a5a24', '#4c6e30'];
function goblinTrevas({ pagina = 0, face = 'normal', perna = 'parado', dy = 0, conjurar = false, chama = 0 } = {}) {
  const O = 10, W = 30, H = 48, p = new Pix(W, H), b = new Pix(W, H), cx = 13, G = PELE_TREVAS, y0 = 2 + dy + O;
  // CAJADO DE CAVEIRA (pedido do usuário): cabo retorcido e, na ponta, uma caveira grande com os olhos verdes acesos;
  // a chama verde sai do alto da caveira (mais alta quando conjura). Erguido quando conjura.
  const sx = cx + 10, topo = conjurar ? y0 - 6 : y0 - 3;
  for (let y = topo + 8; y < 36 + O + (conjurar ? -3 : 0); y++) { const tx = Math.round(Math.sin(y * 0.7) * 0.8); p.set(sx + tx, y, '#3a2a1e'); p.set(sx + tx + 1, y, '#241810'); }
  p.set(sx - 1, topo + 11, '#3a2a1e'); p.set(sx - 2, topo + 10, '#3a2a1e'); p.set(sx + 2, topo + 13, '#3a2a1e');                   // galhos tortos
  const CAV = ['.XXXXX.', 'XXXXXXX', 'XEEXEEX', 'XEEXEEX', 'XXXNXXX', '.XXXXX.', '.TDTDT.'];
  const OSSO = '#e8e0c8', OSSO2 = '#b8b098', ESC = '#1a1414';
  CAV.forEach((l, j) => [...l].forEach((c, i) => {
    const x = sx - 3 + i, y = topo + j;
    if (c === 'X') p.set(x, y, i >= 5 || j >= 5 ? OSSO2 : OSSO);
    else if (c === 'E') { p.set(x, y, VERDE_MAGIA[1]); b.set(x, y, VERDE_MAGIA[1]); }
    else if (c === 'N' || c === 'D') p.set(x, y, ESC);
    else if (c === 'T') p.set(x, y, OSSO);
  }));
  const ch = conjurar ? 5 : 2 + chama;                                                                                               // chama verde saindo do alto da caveira
  for (let k = 0; k < ch + 1; k++) { const w = Math.max(0, Math.round((ch + 1 - k) * 0.5)); for (let x = -w; x <= w; x++) { const c = k < 1 ? VERDE_MAGIA[2] : x === 0 && k < ch ? VERDE_MAGIA[0] : VERDE_MAGIA[1]; p.set(sx + x, topo - 1 - k, c); b.set(sx + x, topo - 1 - k, c); } }
  // pés e fumaça escura saindo do chão
  const pernas = { parado: [[-4, 0], [2, 0]], a: [[-4, -1], [2, 0]], b: [[-4, 0], [2, -1]] }[perna];
  for (const [px, py] of pernas) p.ret(cx + px - 1, 34 + O + py + dy, 4, 2, '#0a0a0c');
  for (const [x, y] of [[-9, 35], [-7, 34], [7, 35], [9, 34], [-11, 36], [11, 36], [0, 36]]) p.set(cx + x, y + O + dy, '#2a2232');
  // manto preto, comprido, rasgado em tiras na barra
  for (let y = 17; y < 35; y++) { const w = 5 + Math.round((y - 17) * 0.4); for (let x = -w; x <= w; x++) {
    if (y > 31 && ((x + 20) % 3 === 0 || (y > 33 && (x + 20) % 3 === 1))) continue;                                              // tiras rasgadas
    p.set(cx + x, y + dy + O, Pix.tom(TREVAS, 0.75 - (x / w) * 0.35 - (y - 17) * 0.02, cx + x, y)); } }
  p.ret(cx - 1, 19 + dy + O, 1, 12, '#050507');
  for (const [x, y] of [[-4, 18], [-3, 19], [-1, 20], [1, 20], [3, 19], [4, 18]]) p.set(cx + x, y + dy + O, '#d8d0b8');             // colar de ossinhos
  p.set(cx, 21 + dy + O, '#e8e0c8');
  // braços: grimório preto (esquerda) e mão ossuda no cajado (direita)
  p.ret(cx - 8, 21 + dy + O, 3, 6, TREVAS[1]); p.ret(cx + 6, 21 + dy + O, 3, 6, TREVAS[1]); p.ret(cx + 7, 27 + dy + O, 3, 2, G[1]);
  const lx = cx - 13, ly = 22 + dy + O;
  p.ret(lx, ly, 7, 8, '#141010'); p.ret(lx, ly, 7, 1, '#2a2020'); p.ret(lx + 6, ly, 1, 8, '#050505');
  p.ret(lx + 1, ly + 1, 5, 6, '#c8bc9c'); p.ret(lx + 3, ly + 1, 1, 6, '#9a8e70');
  for (const [x, y] of [[lx + 2, ly + 3], [lx + 4, ly + 2], [lx + 4, ly + 4], [lx + 2, ly + 5]]) { p.set(x, y, '#2ec870'); b.set(x, y, '#2ec870'); }
  if (pagina) p.ret(lx + 3, ly - 1, 3, 4, '#d8ccac');
  // capuz pontudo preto (atrás), cabeça escura e orelhas furando o capuz
  const hy = 10 + dy + O;
  p.elipse(cx, hy, 10, 9.5, (x, y, ex, ey) => Pix.tom(TREVAS, 0.7 - ex * 0.3 - ey * 0.4, x, y));
  for (let k = 0; k < 9; k++) { const w = Math.max(0, Math.round(4 - k * 0.45)), dx = Math.round(k * 0.35); for (let x = -w; x <= w; x++) p.set(cx + x + dx, hy - 9 - k, TREVAS[k < 3 ? 1 : 2]); }   // ponta do capuz caída para trás
  p.elipse(cx, hy + 1, 6.5, 6.2, (x, y, ex, ey) => Pix.tom(G, 0.7 - ex * 0.3 - ey * 0.35, x, y));
  for (const s2 of [-1, 1]) for (let k = 0; k < 6; k++) { const x = cx + s2 * (9 + k), y = hy - Math.round(k * 0.6); p.set(x, y, G[1]); p.set(x, y + 1, G[0]); }
  // sombra do capuz sobre a testa e os olhos (o rosto fica escondido)
  for (let y = hy - 6; y <= hy; y++) for (let x = -7; x <= 7; x++) if (p.opaco(cx + x, y) && (y < hy - 2 || Math.abs(x) > 4 + (y - hy + 2))) p.set(cx + x, y, '#07090a');
  p.ret(cx - 1, hy + 2, 2, 4, G[0]); p.set(cx, hy + 6, G[0]);                                                                       // nariz comprido
  // olhos verdes acesos, puxados (bravos); maiores quando conjura ou em alerta
  const grande = face === 'alerta' || conjurar;
  for (const [ox, dir] of [[-5, 1], [2, -1]]) {
    const pts = grande ? [[0, 0], [1, 0], [2, 0], [0, -1], [1, -1], [2, -1]] : [[0, 0], [1, 0], [2, 0], [dir > 0 ? 2 : 0, -1]];
    for (const [x, y] of pts) { p.set(cx + ox + x, hy - 1 + y, VERDE_MAGIA[1]); b.set(cx + ox + x, hy - 1 + y, VERDE_MAGIA[1]); }
    p.set(cx + ox + 1, hy - 1, VERDE_MAGIA[0]); b.set(cx + ox + 1, hy - 1, VERDE_MAGIA[0]);
  }
  // sorriso de dentes pontudos (abre mais rindo/conjurando)
  const abre = face === 'rindo' || conjurar;
  for (let x = -4; x <= 4; x++) { p.set(cx + x, hy + 6, '#0a0a0a'); if (abre) p.set(cx + x, hy + 7, '#0a0a0a'); }
  for (const x of [-3, -1, 1, 3]) p.set(cx + x, hy + 6, '#f0ead8');
  if (abre) for (const x of [-2, 0, 2]) p.set(cx + x, hy + 7, '#f0ead8');
  p.contorno('#050507');
  return [p, b];
}

function spriteGoblin(desenho) {
  const quadros = [], brilho = [], add = (op) => { const [q, b] = desenho(op); quadros.push(q); brilho.push(b); return quadros.length - 1; };
  const a0 = add({}), a1 = add({ pagina: 1, chama: 1 }), a2 = add({ dy: 1, chama: 1 });
  const f0 = add({ face: 'feliz' }), f1 = add({ face: 'feliz', dy: 1, chama: 1 });
  const r0 = add({ face: 'rindo', chama: 1 }), r1 = add({ face: 'rindo', dy: 1 });
  const al = add({ face: 'alerta' });
  const c0 = add({ conjurar: true }), c1 = add({ conjurar: true, dy: -1 });
  const wa = add({ perna: 'a' }), wb = add({ perna: 'b', dy: 1, chama: 1 });
  return { quadros, brilho,
    anims: { parado: { q: [a0, a1, a0, a1, a2, a0], fps: 6 }, anotando: { q: [a0, a1], fps: 6 }, feliz: { q: [f0, f0, f1, f1], fps: 3 },
      rindo: { q: [r0, r1], fps: 6 }, alerta: { q: [al], fps: 1 }, conjurar: { q: [c0, c1], fps: 6 },
      andando: { q: [wa, a0, wb, a0], fps: 8 }, correndo: { q: [wa, a0, wb, a0], fps: 14 }, pulando: { q: [wa], fps: 1 } },
    sombra: true, personagem: true };
}

// ---------------------------------------------------------------- heróis aventureiros (gerador de pessoas) + deitados (dormindo)
// Desenho próprio: armadura de couro, capa curta, cabelos e cores diferentes (nada de túnica verde nem gorro pontudo).
export { deitado as deitadoPreset, tico };
export const HEROIS = {
  'heroi-aventureiro': { cores: { pele: '#f0c4a0', cabelo: '#c8562a', tronco: '#8a5a34', calca: '#3a3a4a', sapato: '#4a3424', capa: '#c8383a', cinto: '#4a2a1a' },
    cabelo: 'bagunçado', capa: true, cinto: true, baixo: 'calca' },
  'heroi-aventureira': { cores: { pele: '#d89a70', cabelo: '#1e1a24', tronco: '#6a4a34', calca: '#4a3a2a', sapato: '#3a2418', capa: '#3a6ac8', cinto: '#2a1e14' },
    cabelo: 'rabo', capa: true, cinto: true, baixo: 'calca' },
  'heroi-grandao': { cores: { pele: '#b07a54', cabelo: '#2a1e1a', bigode: '#2a1e1a', tronco: '#7a6a5a', calca: '#3a3a44', sapato: '#2a2420', capa: '#e8b030', cinto: '#4a3424' },
    cabelo: 'careca', bigode: true, capa: true, cinto: true, corpo: 'largo', baixo: 'calca' },
};
// deitado no chão (90°, cabeça para a direita), olhos fechados: o herói que caiu dormindo
function deitado(preset) {
  const s = pessoa(preset), q = s.quadros[s.anims['rosto-feliz']?.q?.[0] ?? 0];
  const r = new Pix(q.h, q.w);
  for (let y = 0; y < q.h; y++) for (let x = 0; x < q.w; x++) { const i = (y * q.w + x) * 4; if (q.d[i + 3]) r.set(q.h - 1 - y, x, [q.d[i], q.d[i + 1], q.d[i + 2]]); }
  // corta as linhas vazias de baixo para o corpo encostar no chão
  let base = r.h - 1; while (base > 0 && ![...Array(r.w).keys()].some((x) => r.d[(base * r.w + x) * 4 + 3])) base--;
  const t = new Pix(r.w, base + 2); for (let y = 0; y <= base; y++) for (let x = 0; x < r.w; x++) { const i = (y * r.w + x) * 4; if (r.d[i + 3]) t.set(x, y + 1, [r.d[i], r.d[i + 1], r.d[i + 2]]); }
  return { quadros: [t], anims: { parado: { q: [0] } }, sombra: true };
}

// ---------------------------------------------------------------- objetos
// espada curta de ferro (vai na mão do herói com "sobre": { id, dx: 0.45, dy: 0.8 }). Todos os estados no mesmo quadro de 40x20,
// com o cabo no meio-embaixo (a mão): parado = de pé; golpe-dir / golpe-esq = deitada, apontando para o lado do golpe (a ação
// "golpe" troca sozinha para esse estado por ~0,25 s e volta).
function espada(estado = 'parado', ang = null) {
  // quadro 40x40 (antes 40x20: o conteúdo antigo fica nos 20 px de baixo, a mão no mesmo lugar); "ang" = quadro do golpe
  const W = 40, H = 40, oy = 20, p = new Pix(W, H), L = '#f0f4fa', M = '#c8ccd8', S = '#8a8e9a', G = '#8a6a3a', g = '#c8a060', C = '#5a3a22';
  if (ang == null) {
    const x0 = 17;
    p.ret(x0 + 3, oy + 1, 1, 1, L); p.ret(x0 + 2, oy + 2, 3, 10, M); p.ret(x0 + 3, oy + 2, 1, 10, L); p.ret(x0 + 4, oy + 3, 1, 9, S);
    p.ret(x0, oy + 12, 7, 2, G); p.ret(x0, oy + 12, 7, 1, g); p.ret(x0 + 2, oy + 14, 3, 4, C); p.ret(x0 + 2, oy + 18, 3, 1, g);
    return p.contorno('#1e1a24');
  }
  // golpe: a espada gira em volta da mão (hx, hy); ang em graus (0 = para a frente, -90 = para cima, +30 = para a frente e para baixo)
  const d = estado === 'golpe-esq' ? -1 : 1, hx = 20, hy = oy + 12, t = (ang * Math.PI) / 180;
  const ux = Math.cos(t) * d, uy = Math.sin(t), nx = -uy, ny = ux;              // ao longo da lâmina e perpendicular
  const pt = (r, k, cor) => p.set(Math.round(hx + ux * r + nx * k), Math.round(hy + uy * r + ny * k), cor);
  for (let r = 4; r <= 17; r += 0.5) { pt(r, -1, L); pt(r, 0, M); pt(r, 1, S); }   // lâmina
  pt(18, 0, L);
  for (let k = -3; k <= 3; k += 0.5) pt(3, k, k <= -2.5 ? g : G);                    // guarda
  for (let r = -1; r <= 2; r += 0.5) { pt(r, -0.5, C); pt(r, 0.5, C); }              // cabo
  pt(-1.5, 0, g);
  return p.contorno('#1e1a24');
}
// PROTÓTIPO (pedido do usuário, 27/11/2026: "capturando e colocando em uma rede"): rede de corda que o herói leva pendurada na mão
// (com "sobre": { id: <herói>, dx: -0.4, dy: 0.25 }, do lado oposto à espada). Estados: vazia; comum/roxo/verde = com o cogumelo
// capturado dentro (o chapéu e o rostinho aparecem pela malha). Quadro 22x24, a mão em cima (o nó da corda).
// Todos os quadros em 80x56 (o motor usa o tamanho do 1º quadro): pendurada, a mão fica em (40, 33) e o saco embaixo, como antes
// (o pé do quadro continua no ponto do "sobre"). "fase" = quadro da captura: o saco gira por cima da cabeça e desce na frente,
// sobre o cogumelo a ~1,4 de distância do herói (a frente do herói é +x; o motor espelha quando ele está virado).
const REDE_MAO = [40, 33];
function rede(cor = null, fase = null) {
  const W = 80, H = 56, p = new Pix(W, H), R = '#c8a868', r = '#8a6a3a';
  const F = { arma: [22, 14, null, 0], cima: [52, 7, null, 0], desce: [67, 30, 'baixo', 12], cobre: [69, 46, 'baixo', 14],
    fecha: [69, 46, 'baixo', 4], volta: [55, 36, null, 0] }[fase] || [40, 47, 'pendurada', 0];
  const [cx, cy, modo, boca] = F, [hx, hy] = REDE_MAO;
  // direção da boca: pendurada/voltando = para a mão; "baixo" = para o chão
  let dx = hx - cx, dy = hy - cy; const n = Math.hypot(dx, dy) || 1; dx /= n; dy /= n;
  if (modo === 'baixo') { dx = 0; dy = 1; }
  const cheia = cor != null && (fase == null || fase === 'fecha' || fase === 'volta');
  if (cheia) {                                          // o cogumelo preso, apertado dentro da rede
    const pal = [['#e0a060', '#b8743a', '#7a4a24'], ['#c8a0e0', '#9a6ab8', '#5a3a7a'], ['#a0d080', '#6aa850', '#3a6a2a']][cor];
    const vira = modo === 'baixo' ? -1 : 1;             // de boca para baixo o cogumelo fica de cabeça para cima mesmo assim
    p.elipse(cx, cy + 3, 4, 4, (x, y, ex) => Pix.tom([CAULE.sombra, CAULE.base, CAULE.luz], 0.8 - ex * 0.3, x, y));
    p.elipse(cx, cy - 1, 7, 5, (x, y, ex, ey) => (y > cy ? null : Pix.tom([pal[2], pal[1], pal[0]], 0.75 - ey * 0.55 - ex * 0.25, x, y)));
    p.set(cx - 2, cy + 2, K); p.set(cx + 2, cy + 2, K); p.set(cx, cy + 4, '#5a2020');
    void vira;
  }
  // malha: losangos de corda dentro do saco redondo + borda
  p.elipse(cx, cy, 8.5, 8, (x, y) => (((x + y) % 4 === 0 || (x - y + 40) % 4 === 0) ? r : undefined));
  for (let a = 0; a < 64; a++) { const t = (a / 64) * Math.PI * 2; p.set(cx + Math.cos(t) * 8.5, cy + Math.sin(t) * 8, R); }
  // boca: faixa de corda perpendicular à direção, na borda do saco (franzida = estreita; aberta = larga)
  const mx = cx + dx * 7.5, my = cy + dy * 7.5, larg = boca || 7;
  for (let k = -larg / 2; k <= larg / 2; k += 0.5) for (const e of [0, 1]) p.set(Math.round(mx - dy * k + dx * e), Math.round(my + dx * k + dy * e), e ? r : R);
  // corda da boca até a mão (pendurada: curtinha, igual à de antes)
  const L = Math.hypot(hx - mx, hy - my), passos = Math.ceil(L * 2);
  for (let k = 0; k <= passos; k++) { const t = k / passos; p.set(Math.round(mx + (hx - mx) * t), Math.round(my + (hy - my) * t), R); }
  p.set(hx, hy, '#e0c890');
  return p.contorno('#3a2a18');
}
function chapeuSolto(grande) {   // o chapéu do Davi sozinho (voa com "mover"/"pular" e volta para a cabeça)
  const p = new Pix(32, 16);
  chapeuTico(p, 16, 13, grande, grande ? CHAPEU_GRANDE : CHAPEU);
  return p.contorno(K);
}

registrarSprites({
  'cogumelo-davi': () => spriteTico(),
  'cogumelo-comum': () => spriteCogumeloComum(0),
  'cogumelo-roxo': () => spriteCogumeloComum(1),
  'cogumelo-verde': () => spriteCogumeloComum(2),
  goblin: () => spriteGoblin(goblinTrevas),
  'goblin-mago': () => spriteGoblin(goblinMago),
  ...Object.fromEntries(Object.entries(HEROIS).map(([k, p]) => [k, () => pessoa(p)])),
  ...Object.fromEntries(Object.entries(HEROIS).map(([k, p]) => [k + '-dormindo', () => deitado(p)])),
  'espada-heroi': () => {   // golpe: levanta (-110°), desce em arco (-60°, -15°) e termina para a frente e um pouco para baixo (+15°)
    const A = [-110, -60, -15, 15], q = [espada()];
    for (const e of ['golpe-dir', 'golpe-esq']) for (const g of A) q.push(espada(e, g));
    return { quadros: q, anims: { parado: { q: [0] }, 'golpe-dir': { q: [1, 2, 3, 4], fps: 18, unica: true }, 'golpe-esq': { q: [5, 6, 7, 8], fps: 18, unica: true } }, sombra: false };
  },
  'rede-heroi': () => {   // + captura: "pegar-<cor>" (gira por cima da cabeça, cobre o cogumelo na frente, fecha e volta cheia)
    const q = [rede(), rede(0), rede(1), rede(2)], anims = { parado: { q: [0] }, vazia: { q: [0] }, comum: { q: [1] }, roxo: { q: [2] }, verde: { q: [3] } };
    ['comum', 'roxo', 'verde'].forEach((nome, cor) => {
      const ids = ['arma', 'cima', 'desce', 'cobre', 'cobre', 'fecha', 'fecha', 'volta'].map((f) => (q.push(rede(cor, f)), q.length - 1));
      anims['pegar-' + nome] = { q: [...ids, 1 + cor], fps: 14, unica: true };
    });
    return { quadros: q, anims, sombra: false };
  },
  'chapeu-davi': () => ({ quadros: [chapeuSolto(false), chapeuSolto(true)], anims: { parado: { q: [0] }, grande: { q: [1] } }, sombra: true }),
}, { grupo: 'Isekai (o cogumelo Davi)', status: 'protótipo', descricoes: {
  'cogumelo-davi': 'o cogumelo protagonista (Davi) do isekai; estados parado/andando/correndo/pulando, assustado, tremendo, sem-chapeu (+andando/tremendo/inspira/espirro), espirro-antes/espirro, feliz, grande (chapéu gigante, mesma cor) e expressões (feliz, rindo, triste, chorando, bravo, surpreso, assustado, envergonhado, pensativo, dormindo)',
  'goblin-mago': 'goblin de chapéu de mago e manto roxo estrelado, guardado para personagens futuros; mesmos estados do goblin',
  goblin: 'o goblin BRUXO DAS TREVAS, rival da série: capuz pontudo preto com o rosto na sombra, manto preto rasgado, colar de ossinhos, grimório, cajado com caveirinha e chama verde, olhos verdes que brilham; parado/anotando, feliz, rindo, alerta, conjurar, andando',
  'rede-heroi': 'rede de corda que o herói leva na mão ("sobre" o herói, dx -0.4, dy 0.25); estados vazia e comum/roxo/verde (com o cogumelo capturado dentro); captura animada pegar-comum/-roxo/-verde (0,6 s: gira, cobre o cogumelo 1,4 à frente do herói, fecha e volta cheia; sumir o cogumelo ~0,3 s depois do início)',
  'cogumelo-comum': 'os outros cogumelos da floresta (figurantes); também cogumelo-roxo e cogumelo-verde',
} });
