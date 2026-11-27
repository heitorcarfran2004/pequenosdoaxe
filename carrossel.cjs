// Monta o carrossel "Por dentro" da LP com páginas REAIS, por gibi e nesta ordem: capa → história → colorir.
// Cada gibi tem uma lista de páginas preferidas; entra o gibi que tem a capa + pelo menos 1 página pronta, e entram
// só as páginas que já existem (converte o PNG da produção para webp na hora). Quem ainda não tem colorir entra com
// 2 páginas de história; quando o colorir ficar pronto, troque a 2ª história por ele (ex.: ['c1','pra colorir']).
// Reescreve o trecho entre <!--CARROSSEL-INICIO--> e <!--CARROSSEL-FIM--> do index.html (a 2ª leva, aria-hidden, é a emenda do loop).
//   node funis/orixas-kids/carrossel.cjs            (uma vez)
//   node funis/orixas-kids/carrossel.cjs --vigiar   (a cada 5 min, até todos os gibis entrarem completos)
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const LP = __dirname, PROD = path.join(LP, '../../entregaveis/orixas-kids/producao');
const H = 'a história', C = 'pra colorir';
const GIBIS = [
  { g: 'exu', nome: 'Exu', cor: '#FFD9D4', p: [['h09', H], ['c1', C]] },
  { g: 'oxum', nome: 'Oxum', cor: '#FFF0B8', p: [['h08', H], ['c1', C]] },
  { g: 'ogum', nome: 'Ogum', cor: '#D6E4FF', p: [['h06', H], ['c1', C]] },
  { g: 'iemanja', nome: 'Iemanjá', cor: '#D4F0FB', p: [['h08', H], ['c1', C]] },
];
const webp = (png, out, w) => {
  if (fs.existsSync(out)) return true;
  if (!fs.existsSync(png)) return false;
  execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-i', png, '-vf', `scale=${w}:-2`, '-c:v', 'libwebp', '-quality', '80', out]);
  return true;
};
function montar() {
  const prontos = GIBIS.map(x => {
    if (!webp(path.join(PROD, x.g, 'pag/capa.png'), path.join(LP, 'img/capas', x.g + '.webp'), 440)) return null;
    const pags = x.p.filter(([n]) => webp(path.join(PROD, x.g, 'pag', n + '.png'), path.join(LP, 'img/paginas', `${x.g}-${n}.webp`), 640));
    return pags.length ? { ...x, pags } : null;
  }).filter(Boolean);
  const fig = (x, oculto) => [
    [`img/capas/${x.g}.webp`, 440, 622, 'a capa', `Capa do gibi de ${x.nome}`],
    ...x.pags.map(([n, leg]) => [`img/paginas/${x.g}-${n}.webp`, 640, 906, leg,
      leg === C ? `Página de colorir do gibi de ${x.nome}` : `Página de quadrinhos do gibi de ${x.nome}`]),
  ].map(([src, w, h, leg, alt]) =>
    `      <figure${oculto ? ' aria-hidden="true"' : ''} style="--c:${x.cor}"><img src="${src}" width="${w}" height="${h}" loading="lazy" alt="${oculto ? '' : alt}"><figcaption><b>${x.nome}</b> · ${leg}</figcaption></figure>`).join('\n');
  const bloco = '<!--CARROSSEL-INICIO-->\n' + prontos.map(x => fig(x, false)).join('\n') + '\n' + prontos.map(x => fig(x, true)).join('\n') + '\n      <!--CARROSSEL-FIM-->';
  const arq = path.join(LP, 'index.html'); const h = fs.readFileSync(arq, 'utf8');
  const novo = h.replace(/<!--CARROSSEL-INICIO-->[\s\S]*?<!--CARROSSEL-FIM-->/, bloco);
  if (novo !== h) fs.writeFileSync(arq, novo);
  const total = prontos.reduce((s, x) => s + 1 + x.pags.length, 0);
  console.log(new Date().toTimeString().slice(0, 5), 'carrossel:', prontos.map(x => `${x.nome} (${1 + x.pags.length})`).join(', ') || 'nenhum', `= ${total} páginas`);
  return prontos.filter(x => x.pags.length === x.p.length).length;
}
if (process.argv.includes('--vigiar')) {
  const volta = () => { if (montar() >= GIBIS.length) process.exit(0); setTimeout(volta, 5 * 60 * 1000); };
  volta();
} else montar();
