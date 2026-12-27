// Generates the site into public/: node site/build.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import { projeler as hepsi } from './projeler.mjs';
import { harita, pano } from './cizimler.mjs';

const projeler = hepsi.filter((p) => !p.taslak);
const kok = new URL('../public/', import.meta.url);
const yaz = (yol, html) => { const u = new URL(yol, kok); mkdirSync(new URL('.', u), { recursive: true }); writeFileSync(u, html); };
const h = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

const sayfa = ({ baslik, aciklama, yol, govde }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${h(baslik)}</title>
<meta name="description" content="${h(aciklama)}">
<meta property="og:title" content="${h(baslik)}">
<meta property="og:description" content="${h(aciklama)}">
<meta property="og:type" content="website">
${yol === null ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="https://nihatalim.com.tr/${yol && `${yol}/`}">`}
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="/style.css">
</head>
<body>
<a class="atla" href="#content">Skip to content</a>
<header class="ust"><a class="ad" href="/">Nihat Alim</a><nav aria-label="Main"><a href="/#projects">Projects</a><a href="/#experience">Experience</a><a href="#contact">Contact</a></nav></header>
<main id="content">
${govde}
</main>
<footer id="contact"><div><h2>Contact</h2><a class="eposta" href="mailto:iletisim@nihatalim.com.tr">iletisim@nihatalim.com.tr</a></div>
<p><a href="https://github.com/nihatalim">GitHub</a><a href="https://www.linkedin.com/in/nihat-alim">LinkedIn</a></p></footer>
</body>
</html>
`;

const resim = ([dosya, alt], tembel) => `<img src="/images/${dosya}.jpg" alt="${h(alt)}"${tembel ? ' loading="lazy"' : ''}>`;
const gorsel = (g, tembel = true) => {
  if (g.tur === 'harita') return `<div class="g harita">${harita()}</div>`;
  if (g.tur === 'pano') return `<div class="g">${pano()}</div>`;
  return `<div class="g ${g.tur}">${g.gorsel.map((x) => resim(x, tembel)).join('')}</div>`;
};
const renk = (p) => `style="--r:${p.renk};--y:${p.yazi}"`;
const rozet = '<span class="rozet">Incubating</span>';
const kart = (p) => `<a class="kart ${p.kart.tur}k${p.genis ? ' genis' : ''}" href="/${p.slug}/" ${renk(p)}><div class="yazi">${rozet}<h3>${p.ad}</h3><p>${p.ozet}</p><span class="git">View project</span></div>${gorsel(p.kart)}</a>`;

const isler = [
  { yer: 'Letgo', unvan: 'Senior Software Engineer', tarih: 'June 2025 – present', ozet: 'I develop and manage end-to-end order flows: basket, payment, order and earn.' },
  { yer: 'Trendyol', unvan: 'Software Engineer', tarih: 'January 2023 – June 2025', ozet: 'I worked on the high-scale system behind Trendyol\'s product data.',
    sayilar: [['~1.5 billion', 'sellable product data entries generated per day'], ['~10M rpm', 'sellable product data served']],
    maddeler: ['Designed high-scale systems with other teams', 'Improved performance and reliability with Multi-AZ deployments'] },
  { yer: 'Turkcell', unvan: 'Software Engineer', tarih: 'December 2021 – January 2023', ozet: 'I worked on billing and payment processes and their transformation.' },
  { yer: 'Huawei', unvan: 'Software Engineer', tarih: 'November 2019 – December 2021', ozet: 'I contributed to the development of new features.' },
];
const is = (i) => `<article class="is"><div><h3>${i.yer}</h3><p>${i.unvan}</p><p class="soluk">${i.tarih}</p></div><div><p class="orta">${i.ozet}</p>${i.sayilar ? `<dl class="sayilar">${i.sayilar.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>` : ''}${i.maddeler ? `<ul>${i.maddeler.map((m) => `<li>${m}</li>`).join('')}</ul>` : ''}</div></article>`;

yaz('index.html', sayfa({
  baslik: 'Nihat Alim, software engineer', aciklama: 'Nihat Alim is a senior software engineer in Istanbul who builds scalable backend systems and his own apps.', yol: '',
  govde: `<section class="giris"><div><h1>Nihat Alim</h1><p class="buyuk">I'm a senior software engineer in Istanbul. I build scalable backend systems, currently order and payment flows at Letgo, and develop my own apps.</p><p class="dugmeler"><a class="dugme" href="#experience">See my experience</a><a class="bag" href="#projects">Browse projects</a></p></div>
<div class="yelpaze">${[['rebox-ai', 'A screen from Rebox'], ['sea-battle-menu', 'Sea Battle main menu'], ['rebox-alerts', 'Rebox alert settings']].map((x) => resim(x)).join('')}</div></section>
<section id="projects" class="bant"><div class="baslik"><h2>Projects</h2><p>All of these are incubating: still in development and not released yet.</p></div><div class="kartlar">${projeler.map(kart).join('\n')}</div></section>
<section id="experience" class="bant deneyim"><h2>Experience</h2>${isler.map(is).join('\n')}</section>
<section class="bant iki"><h2>About me</h2><p class="orta">I like solving complex problems and working in a team. I'm curious by nature: I want to understand the root cause of things, and I approach problems with a critical mindset. Outside work, I swim and play the guitar.</p></section>
<section class="bant iki"><h2>Skills</h2><dl class="kunye">${[['Languages', 'Java, Go'], ['Architecture', 'Microservices, Kafka, Elasticsearch'], ['Operations', 'Kubernetes, CI/CD, observability']].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></section>
<section class="bant iki"><h2>Education</h2><dl class="kunye"><div><dt>Software Engineering</dt><dd>Firat University</dd></div><div><dt>GPA</dt><dd>3.15</dd></div></dl></section>`,
}));

projeler.forEach((p, i) => {
  const s = projeler[(i + 1) % projeler.length];
  const bolum = (b) => `<section class="bant iki"><h2>${b.baslik}</h2>${b.liste ? `<dl class="ozellik">${b.liste.map(([a, c]) => `<div><dt>${a}</dt><dd>${c}</dd></div>`).join('')}</dl>` : b.adimlar ? `<ol class="adimlar">${b.adimlar.map((a) => `<li>${a}</li>`).join('')}</ol>` : `<p class="orta">${b.metin}</p>`}</section>`;
  yaz(`${p.slug}/index.html`, sayfa({
    baslik: `${p.ad} | Nihat Alim`, aciklama: `${p.ozet} Incubating, not released yet.`, yol: p.slug,
    govde: `<section class="kapak ${p.kapak.tur}k" ${renk(p)}><div class="yazi">${rozet}<h1>${p.ad}</h1><p class="buyuk">${p.giris}</p></div>${gorsel(p.kapak, false)}</section>
<section class="bant"><dl class="kunye">${p.kunye.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl></section>
${p.bolumler.map(bolum).join('\n')}
${p.galeri ? `<section class="galeri ${p.galeri.tur}" ${renk(p)}>${p.galeri.gorsel.map((x) => `<figure>${resim(x, true)}<figcaption>${x[1]}</figcaption></figure>`).join('')}</section>` : ''}
${p.not ? `<p class="bant not">${p.not}</p>` : ''}
<a class="sonraki" href="/${s.slug}/" ${renk(s)}><span>Next project</span><b>${s.ad}</b></a>`,
  }));
});

yaz('404.html', sayfa({ baslik: 'Page not found | Nihat Alim', aciklama: 'This page does not exist.', yol: null, govde: '<section class="bant bos"><h1>Page not found</h1><p class="buyuk">It may have moved, or it may never have existed.</p><p><a class="dugme" href="/">Back to the home page</a></p></section>' }));
yaz('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['', ...projeler.map((p) => `${p.slug}/`)].map((y) => `<url><loc>https://nihatalim.com.tr/${y}</loc></url>`).join('')}</urlset>\n`);
