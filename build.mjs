/*
 * Student Names: Akbota Bekenkyzy, Aisha Turganbai, Abdul-rahman Aslam
 * Student IDs: 240116041, 240116084, 240116091
 * Course: PED 379 — Web Programming
 * Section: [to be completed by the group]
 * Assignment: Midterm 2 Project
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { ARCHIVE } from './archive.js';

// Vite places the browser-ready HTML, JavaScript, CSS, and images here.
const clientDirectory = path.resolve('dist/client');
const files = [];

// Walk through every nested directory so all built client files can be packaged.
async function collectFiles(directory) {
  for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    // Recurse into folders; store file paths so the next phase can read their contents.
    if (entry.isDirectory()) await collectFiles(file);
    else files.push(file);
  }
}

// Begin collecting the output created by Vite.
await collectFiles(clientDirectory);

// Map file extensions to response content types used when the server serves each asset.
const mime = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.ico': 'image/x-icon',
  '.jpeg': 'image/jpeg',
  '.jpg': 'image/jpeg',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2'
};

// Binary files need base64 encoding in the generated JavaScript; text files do not.
const binaryExtensions = new Set(['.ico','.jpeg','.jpg','.png','.webp','.woff','.woff2']);
const assets = {};

// Read each client file and keep its URL, MIME type, and encoded content together.
for (const file of files) {
  const relativePath = path.relative(clientDirectory, file).split(path.sep).join('/');
  const url = '/' + relativePath;
  const extension = path.extname(file).toLowerCase();
  const binary = binaryExtensions.has(extension);
  assets[url] = {
    type: mime[extension] || 'application/octet-stream',
    binary,
    body: await fs.readFile(file, binary ? 'base64' : 'utf8')
  };
}

// Include the API handler source so the generated Worker bundle contains the AI endpoint.
const api = await fs.readFile('api.mjs', 'utf8');

// This Worker-style fetch function routes AI requests separately from static client assets.
const handler = `
export default {async fetch(request,env) {
  const path=new URL(request.url).pathname;
  if(path==='/api/ask')return ask(request,env,records);
  const file=assets[path==='/'||path==='/index.html'?'/index.html':path];
  if(!file)return new Response('Not found',{status:404});
  const body=file.binary?Uint8Array.from(atob(file.body),c=>c.charCodeAt(0)):file.body;
  return new Response(body,{headers:{'Content-Type':file.type}});
}};`;

// Ensure the generated server output directory exists before writing its entry module.
await fs.mkdir('dist/server', { recursive: true });

// Combine the API code, curated archive, built assets, and router into one server module.
await fs.writeFile(
  'dist/server/index.js',
  api + '\nconst records=' + JSON.stringify(ARCHIVE) +
    ';\nconst assets=' + JSON.stringify(assets) + ';\n' + handler
);
