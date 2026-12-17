// Gera a thumb (1280x720) a partir do titulo.html: node projetos/isekai-davi-longo-01/thumb/gerar.mjs [saida.png]
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
const AQUI = path.dirname(fileURLToPath(import.meta.url));
const saida = path.resolve(process.argv[2] || path.join(AQUI, 'thumb.png'));
const b = await chromium.launch();
const pg = await b.newPage({ viewport: { width: 1280, height: 720 } });
pg.on('pageerror', (e) => console.error('Erro:', e.message));
await pg.goto(pathToFileURL(path.join(AQUI, 'titulo.html')).href);
await pg.waitForFunction(() => window.pronto, null, { timeout: 20000 });
await pg.locator('#t').screenshot({ path: saida });
await b.close();
console.log('Salvo em', saida);
