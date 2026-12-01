/*
 * Student Names: Батырханұлы Бекжан, Байсалбаев Нұртолған, Қырғызбай Зарина
 * Student IDs: [to be completed by the group]
 * Course: PED 379 — Web Programming
 * Section: [to be completed by the group]
 * Assignment: Midterm 2 Project
 */
import fs from 'node:fs/promises';
import vm from 'node:vm';
const scope = {window:{}};
vm.runInNewContext(await fs.readFile('archive.js','utf8'),scope);
const assets = {};
const paths = {'/':'index.html','/styles.css':'styles.css','/app.js':'app.js','/assistant.js':'assistant.js','/archive.js':'archive.js'};
for (let i=1;i<=6;i++) {
  const path='assets/images/relic-'+i+'.png';
  paths['/'+path]=path;
}
const mime = {html:'text/html; charset=utf-8',css:'text/css; charset=utf-8',js:'text/javascript; charset=utf-8',png:'image/png'};
for (const [url,file] of Object.entries(paths)) {
  const ext=file.split('.').pop();
  assets[url]={type:mime[ext],binary:ext==='png',body:await fs.readFile(file,ext==='png'?'base64':'utf8')};
}
const api=await fs.readFile('api.mjs','utf8');
const handler = `
export default {async fetch(request,env) {
  const path=new URL(request.url).pathname;
  if(path==='/api/ask')return ask(request,env,records);
  const file=assets[path==='/index.html'?'/':path];
  if(!file)return new Response('Not found',{status:404});
  const body=file.binary?Uint8Array.from(atob(file.body),c=>c.charCodeAt(0)):file.body;
  return new Response(body,{headers:{'Content-Type':file.type}});
}};`;
await fs.mkdir('dist/server',{recursive:true});
await fs.writeFile('dist/server/index.js',api+'\nconst records='+JSON.stringify(scope.window.ARCHIVE)+';\nconst assets='+JSON.stringify(assets)+';\n'+handler);
