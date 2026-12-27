const fs = require('node:fs/promises');
const path = require('node:path');
const { promisify } = require('node:util');
const curl = promisify(require('node:child_process').execFile);
const origin = 'https://infracorp.global';
const root = path.resolve('infracorp');
const assets = /\.(?:m?js|css|json|webmanifest|svg|png|jpe?g|webp|avif|gif|ico|woff2?|ttf|glb|gltf|bin|ktx2|hdr|exr|wasm)(?:\?[^\s"'`<>)]*)?$/i;
const pages = new Set(['/', '/adiabat', '/spaceit', '/mantle', '/riviera']);
const jobs = new Map();
const media = new Set();
function add(reference, parent) {
  let url;
  try { url = new URL(reference, parent); } catch { return; }
  if (url.origin !== origin || !/^\/[\w./%+-]*$/.test(url.pathname)) return;
  if (/\.(mp4|webm|mp3|wav|ogg|aac|m4a)(\?|$)/i.test(url.href)) media.add(url.pathname);
  if (!pages.has(url.pathname) && !assets.test(url.pathname)) return;
  if (!jobs.has(url.pathname)) jobs.set(url.pathname, url);
}
function scan(data, url) {
  for (const match of data.matchAll(/(?:["'`]|url\(\s*)((?:\/|\.\/|\.\.\/)[\w][^\s"'`<>),;]*)(?=["'`)]|\s)/gi)) add(match[1], url);
}
async function download([pathname, url]) {
  const isPage = pages.has(pathname);
  const file = path.join(root, pathname, ...(isPage ? ['index.html'] : []));
  try {
    await fs.mkdir(path.dirname(file), { recursive: true });
    if (pathname !== '/' && !(await fs.stat(file).catch(() => null))) {
      await curl('curl.exe', ['-fsSL', '--max-time', '55', url.href, '-o', file]);
    }
    if (isPage || /\.(m?js|css|json|webmanifest|gltf)$/i.test(pathname)) {
      scan(await fs.readFile(file, 'utf8'), url);
    }
  } catch (error) {
    console.warn('Failed', pathname, error.stderr || error.message);
  }
}
async function main() {
  for (const page of pages) add(page, origin);
  let offset = 0;
  while (offset < jobs.size) {
    const batch = [...jobs].slice(offset, offset + 10);
    offset += batch.length;
    await Promise.all(batch.map(download));
  }
  console.log('Discovered', jobs.size, 'pages and assets');
  console.log('Media references:', [...media].join(', ') || 'none');
}
main().catch(error => { console.error(error); process.exitCode = 1; });

