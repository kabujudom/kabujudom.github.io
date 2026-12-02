import { spawnSync } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const workspace = require('../angular.json');
const caseStudies = require('../src/app/pages/case-study/case-studies.json');
const contentDirectory = new URL('../src/app/pages/case-study/content/', import.meta.url);
const args = process.argv.slice(2);
const build = spawnSync(process.execPath, [require.resolve('@angular/cli/bin/ng.js'), 'build', ...args], {
  stdio: 'inherit',
});

if (build.error) throw build.error;
if (build.status !== 0) process.exit(build.status ?? 1);

// Match the Angular CLI's output-path override for builds outside dist/.
const outputFlag = args.findIndex(arg => arg === '--output-path' || arg.startsWith('--output-path='));
const outputPath = outputFlag === -1
  ? workspace.projects.kabuWebsite.architect.build.options.outputPath
  : args[outputFlag].split('=')[1] ?? args[outputFlag + 1];
const browserDirectory = join(outputPath, 'browser');
const index = await readFile(join(browserDirectory, 'index.html'), 'utf8');
const site = 'https://kabujudom.github.io/';

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

const titlePattern = /<title>[^<]*<\/title>/i;
const appRoot = '<app-root></app-root>';
if (!titlePattern.test(index) || !index.includes(appRoot)) {
  throw new Error('The Angular output is missing a title or an empty app root.');
}

for (const [slug, study] of Object.entries(caseStudies)) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error(`Invalid case study slug: ${slug}`);
  }

  const path = `projects/${slug}/`;
  const pageUrl = new URL(path, site).href;
  const title = `${study.title} | Karam Abu Judom`;
  const pageMetadata = [
    ['name', 'description', study.description],
    ['property', 'og:type', 'article'],
    ['property', 'og:title', title],
    ['property', 'og:description', study.description],
    ['property', 'og:url', pageUrl],
  ];
  if (study.image) {
    pageMetadata.push(
      ['property', 'og:image', new URL(study.image, site).href],
      ['property', 'og:image:alt', study.imageAlt ?? study.title],
      ['name', 'twitter:card', 'summary_large_image'],
    );
  }

  const article = await readFile(new URL(`${slug}.html`, contentDirectory), 'utf8');
  const tags = pageMetadata.map(([attribute, key, value]) =>
    `<meta ${attribute}="${key}" content="${escapeHtml(value)}" data-case-study-metadata>`);
  const renderedPage = index
    .replace(titlePattern, () => `<title>${escapeHtml(title)}</title>`)
    .replace('</head>', () =>
      `<link rel="canonical" href="${pageUrl}" data-case-study-metadata>\n${tags.join('\n')}\n</head>`)
    .replace(appRoot, () => `<app-root>
      <main class="case-study">
        <a href="/projects">All projects</a>
        <h1>${escapeHtml(study.title)}</h1>
        <div>${article}</div>
      </main>
    </app-root>`);

  const pagePath = join(browserDirectory, path, 'index.html');
  await mkdir(dirname(pagePath), { recursive: true });
  await writeFile(pagePath, renderedPage);
  console.log(`Prerendered /${path} to ${pagePath}`);
}
