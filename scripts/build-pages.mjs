import { copyFile, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const dist = join(root, 'dist');
const viteBin = join(root, 'node_modules', 'vite', 'bin', 'vite.js');
const repoName = process.env.PAGES_REPO_NAME ?? 'koleso-m8-site';
const pagesBasePath = process.env.PAGES_BASE_PATH ?? `/${repoName}/`;
const pagesSiteUrl = process.env.PAGES_SITE_URL ?? `https://rombensonn.github.io/${repoName}/`;

const run = (command, args, env = {}) => {
  const result = spawnSync(command, args, {
    cwd: root,
    env: { ...process.env, ...env },
    stdio: 'inherit',
  });

  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
};

run(process.execPath, [viteBin, 'build', '--base', pagesBasePath], {
  VITE_SITE_URL: pagesSiteUrl,
});

run(process.execPath, [join(root, 'scripts', 'prerender.mjs')], {
  SITE_URL: pagesSiteUrl,
});

await copyFile(join(dist, 'index.html'), join(dist, '404.html'));
await writeFile(join(dist, '.nojekyll'), '', 'utf8');

const sitemapPath = join(dist, 'sitemap.xml');
const robotsPath = join(dist, 'robots.txt');

for (const [filePath, replacement] of [
  [sitemapPath, pagesSiteUrl.replace(/\/$/, '')],
  [robotsPath, pagesSiteUrl.replace(/\/$/, '')],
]) {
  const content = await readFile(filePath, 'utf8');
  const nextContent = content.replaceAll('https://koleso-m8.ru', replacement);
  await writeFile(filePath, nextContent, 'utf8');
}
