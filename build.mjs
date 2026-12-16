/**
 * Build com esbuild + pré-renderização (SSG) para SEO.
 *
 *   npm run build   → gera dist/ com HTML já renderizado (React hidrata no cliente)
 *   npm run dev     → servidor local com rebuild automático em http://localhost:5173
 */
import * as esbuild from 'esbuild';
import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const dev = process.argv.includes('--dev');
const outdir = 'dist';
const { site, faqs, tagline } = await import(pathToFileURL(path.resolve('src/content.js')).href);

const common = {
  bundle: true,
  jsx: 'automatic',
  loader: { '.js': 'jsx' },
  logLevel: 'info',
  define: {
    'process.env.NODE_ENV': JSON.stringify(dev ? 'development' : 'production'),
    __BUILD_YEAR__: String(new Date().getFullYear()),
  },
};

function jsonLd() {
  const url = site.url;
  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${url}/#website`,
        url: `${url}/`,
        name: 'Kethelyn Gonçalves · Psicóloga',
        inLanguage: 'pt-BR',
      },
      {
        '@type': 'Person',
        '@id': `${url}/#kethelyn`,
        name: site.name,
        jobTitle: 'Psicóloga',
        description: tagline,
        image: `${url}/img/kethelyn-retrato.jpg`,
        url: `${url}/`,
        sameAs: [site.instagram],
        hasCredential: { '@type': 'EducationalOccupationalCredential', credentialCategory: 'Registro profissional', name: site.crp },
      },
      {
        '@type': 'ProfessionalService',
        '@id': `${url}/#servico`,
        name: 'Psicoterapia on-line · Kethelyn Gonçalves',
        description:
          'Atendimento psicológico on-line para adolescentes e adultos, com ética, sigilo e respeito à singularidade de cada pessoa.',
        url: `${url}/`,
        image: `${url}/img/og-kethelyn.jpg`,
        telephone: `+${site.whatsappNumber}`,
        email: site.email,
        areaServed: { '@type': 'Country', name: 'Brasil' },
        availableLanguage: 'pt-BR',
        founder: { '@id': `${url}/#kethelyn` },
        audience: [
          { '@type': 'PeopleAudience', suggestedMinAge: 12, suggestedMaxAge: 17, audienceType: 'Adolescentes' },
          { '@type': 'PeopleAudience', suggestedMinAge: 18, audienceType: 'Adultos' },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}/#faq`,
        mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
      },
    ],
  }).replace(/</g, '\\u003c');
}

async function html(appHtml = '') {
  const tpl = await readFile('index.html', 'utf8');
  return tpl
    .replaceAll('%SITE_URL%', site.url)
    .replace('%JSON_LD%', jsonLd())
    .replace('<!--app-->', appHtml);
}

async function copyPublic() {
  await cp('public', outdir, { recursive: true });
  const today = new Date().toISOString().slice(0, 10);
  await writeFile(
    `${outdir}/sitemap.xml`,
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${site.url}/</loc><lastmod>${today}</lastmod><changefreq>monthly</changefreq><priority>1.0</priority></url>\n</urlset>\n`,
  );
  await writeFile(`${outdir}/robots.txt`, `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
}

await rm(outdir, { recursive: true, force: true });
await mkdir(`${outdir}/assets`, { recursive: true });
await copyPublic();

const clientOptions = {
  ...common,
  entryPoints: { app: 'src/main.jsx' },
  outdir: `${outdir}/assets`,
  format: 'esm',
  target: ['es2020', 'safari15'],
  minify: !dev,
  sourcemap: dev,
};

if (dev) {
  await writeFile(`${outdir}/index.html`, await html());
  const ctx = await esbuild.context(clientOptions);
  await ctx.watch();
  const { port } = await ctx.serve({ servedir: outdir, port: 5173 });
  console.log(`\n  Kethelyn · dev server em http://localhost:${port}\n`);
} else {
  await esbuild.build(clientOptions);

  // SSR: renderiza o App em Node e injeta no HTML (conteúdo indexável sem JS)
  await esbuild.build({
    ...common,
    entryPoints: ['src/entry-server.jsx'],
    outfile: '.ssr/entry-server.mjs',
    platform: 'node',
    format: 'esm',
    packages: 'external',
    loader: { ...common.loader, '.css': 'empty' },
    logLevel: 'warning',
  });
  const { render } = await import(pathToFileURL(path.resolve('.ssr/entry-server.mjs')).href + `?t=${Date.now()}`);
  await writeFile(`${outdir}/index.html`, await html(render()));
  await rm('.ssr', { recursive: true, force: true });
  console.log('  ✓ dist/index.html pré-renderizado');
}
