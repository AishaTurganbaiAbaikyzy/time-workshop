/*
 * Student Names: Батырханұлы Бекжан, Байсалбаев Нұртолған, Қырғызбай Зарина
 * Student IDs: [to be completed by the group]
 * Course: PED 379 — Web Programming
 * Section: [to be completed by the group]
 * Assignment: Midterm 2 Project
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { ARCHIVE } from './archive.js';

const clientDirectory = path.resolve('dist/client');
const files = [];

async function collectFiles(directory) {
  for (const entry of await fs.readdir(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) await collectFiles(file);
    else files.push(file);
  }
}

await collectFiles(clientDirectory);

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
const binaryExtensions = new Set(['.ico','.jpeg','.jpg','.png','.webp','.woff','.woff2']);
const assets = {};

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

const api = await fs.readFile('api.mjs', 'utf8');
const handler = `
export default {async fetch(request,env) {
  const path=new URL(request.url).pathname;
  if(path==='/api/ask')return ask(request,env,records);
  const file=assets[path==='/'||path==='/index.html'?'/index.html':path];
  if(!file)return new Response('Not found',{status:404});
  const body=file.binary?Uint8Array.from(atob(file.body),c=>c.charCodeAt(0)):file.body;
  return new Response(body,{headers:{'Content-Type':file.type}});
}};`;

await fs.mkdir('dist/server', { recursive: true });
await fs.writeFile(
  'dist/server/index.js',
  api + '\nconst records=' + JSON.stringify(ARCHIVE) +
    ';\nconst assets=' + JSON.stringify(assets) + ';\n' + handler
);
