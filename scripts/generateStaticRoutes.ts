import fs from 'node:fs';
import path from 'node:path';
import { getAllStaticRoutes } from '../src/utils/router';
import { buildRouteSeoMetadata, ResolvedSeoMetadata } from '../src/utils/seo';
import { SiteConfig } from '../src/config/siteConfig';

const distDir = path.resolve(process.cwd(), 'dist');
const templatePath = path.join(distDir, 'index.html');

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function escapeHtmlText(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function buildBuildTimeSiteConfig(): SiteConfig {
  const rawSiteUrl = (process.env.VITE_SITE_URL ?? '').trim().replace(/\/+$/, '');
  const allowIndexing = process.env.VITE_ALLOW_INDEXING === 'true';
  const contactEmail = (process.env.VITE_CONTACT_EMAIL ?? '').trim();
  const formEndpoint = (process.env.VITE_CONTACT_FORM_ENDPOINT ?? '').trim();

  return {
    brandName: 'Vértice Web Studio',
    regionLabel: {
      es: 'Argentina · Latinoamérica · Proyectos Internacionales',
      en: 'Argentina · Latin America · International Projects',
    },
    contact: {
      whatsappNumber: '5491150977425',
      whatsappDisplay: '+54 9 11 5097-7425',
      whatsappIsProvisional: true,
      email: contactEmail,
      formEndpoint,
    },
    seo: {
      canonicalOrigin: rawSiteUrl,
      allowIndexing: Boolean(allowIndexing && rawSiteUrl),
    },
    features: {
      enableOwnProductsCatalog: false,
    },
  };
}

function injectRouteSeoIntoHtml(template: string, meta: ResolvedSeoMetadata): string {
  let html = template;

  // Update <html lang="...">
  html = html.replace(/<html\s+lang="[^"]*"/i, `<html lang="${meta.lang}"`);

  // Replace <title>
  html = html.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtmlText(meta.title)}</title>`
  );

  // Replace standard meta tags
  html = html.replace(
    /<meta\s+name="description"[\s\S]*?\/>/i,
    `<meta name="description" content="${escapeHtmlAttr(meta.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="robots"[\s\S]*?\/>/i,
    `<meta name="robots" content="${escapeHtmlAttr(meta.robots)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:locale"\s+content="[^"]*"\s*\/>/i,
    `<meta property="og:locale" content="${meta.ogLocale}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"[\s\S]*?\/>/i,
    `<meta property="og:title" content="${escapeHtmlAttr(meta.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"[\s\S]*?\/>/i,
    `<meta property="og:description" content="${escapeHtmlAttr(meta.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:title"[\s\S]*?\/>/i,
    `<meta name="twitter:title" content="${escapeHtmlAttr(meta.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"[\s\S]*?\/>/i,
    `<meta name="twitter:description" content="${escapeHtmlAttr(meta.description)}" />`
  );

  // Inject conditional canonical, og:url, hreflang alternates, and structured JSON-LD
  const extraHeadTags: string[] = [];
  if (meta.canonicalUrl) {
    extraHeadTags.push(
      `    <link rel="canonical" href="${escapeHtmlAttr(meta.canonicalUrl)}" />`
    );
    extraHeadTags.push(
      `    <meta property="og:url" content="${escapeHtmlAttr(meta.canonicalUrl)}" />`
    );
  }
  for (const alt of meta.alternates) {
    extraHeadTags.push(
      `    <link rel="alternate" hreflang="${alt.hreflang}" href="${escapeHtmlAttr(alt.href)}" data-vertice-hreflang="true" />`
    );
  }
  extraHeadTags.push(
    `    <script id="vertice-schema-jsonld" type="application/ld+json">${JSON.stringify(meta.jsonLd)}</script>`
  );

  html = html.replace('</head>', `${extraHeadTags.join('\n')}\n  </head>`);
  return html;
}

function run(): void {
  if (!fs.existsSync(templatePath)) {
    throw new Error(`dist/index.html not found at ${templatePath}. Run vite build first.`);
  }

  const template = fs.readFileSync(templatePath, 'utf-8');
  const config = buildBuildTimeSiteConfig();
  const routes = getAllStaticRoutes();

  let generatedCount = 0;

  for (const entry of routes) {
    const meta = buildRouteSeoMetadata(entry.route, entry.route.lang, config);
    const html = injectRouteSeoIntoHtml(template, meta);

    if (entry.pathname === '/') {
      fs.writeFileSync(templatePath, html, 'utf-8');
    } else {
      const relativeDir = entry.pathname.replace(/^\/+/, '');
      const targetDir = path.join(distDir, relativeDir);
      fs.mkdirSync(targetDir, { recursive: true });
      fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf-8');
    }
    generatedCount += 1;
  }

  // Generate sitemap.xml ONLY when a real production domain + indexing flag are enabled
  if (config.seo.allowIndexing && config.seo.canonicalOrigin) {
    const urls = routes
      .map((entry) => {
        const meta = buildRouteSeoMetadata(entry.route, entry.route.lang, config);
        if (!meta.canonicalUrl) return null;
        const altXml = meta.alternates
          .map(
            (alt) =>
              `    <xhtml:link rel="alternate" hreflang="${alt.hreflang}" href="${escapeHtmlAttr(alt.href)}" />`
          )
          .join('\n');
        return [
          '  <url>',
          `    <loc>${escapeHtmlText(meta.canonicalUrl)}</loc>`,
          altXml,
          '  </url>',
        ]
          .filter(Boolean)
          .join('\n');
      })
      .filter(Boolean)
      .join('\n');

    const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${urls}\n</urlset>\n`;
    fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf-8');
    console.log(`[vertice-static-seo] Generated ${generatedCount} static HTML routes + sitemap.xml`);
  } else {
    console.log(
      `[vertice-static-seo] Generated ${generatedCount} static HTML routes (pre-domain noindex mode active; sitemap.xml omitted).`
    );
  }
}

run();
