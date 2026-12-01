/*
 * Student Names: Батырханұлы Бекжан, Байсалбаев Нұртолған, Қырғызбай Зарина
 * Student IDs: [to be completed by the group]
 * Course: PED 379 — Web Programming
 * Section: [to be completed by the group]
 * Assignment: Midterm 2 Project
 */
import http from 'node:http';
import worker from './dist/server/index.js';
const portArg = process.argv.indexOf('--port');
const port = Number(portArg >= 0 ? process.argv[portArg + 1] : process.env.PORT || 5173);
http.createServer(async (incoming,outgoing)=>{
  try {
    const buffers=[];let size=0;
    for await(const chunk of incoming){size+=chunk.length;if(size>8192){outgoing.writeHead(413).end();return;}buffers.push(chunk);}
    const request=new Request(new URL(incoming.url,'http://localhost'),{method:incoming.method,headers:incoming.headers,body:buffers.length?Buffer.concat(buffers):undefined});
    const response=await worker.fetch(request,process.env);
    outgoing.writeHead(response.status,Object.fromEntries(response.headers));outgoing.end(Buffer.from(await response.arrayBuffer()));
  }catch{outgoing.writeHead(500).end('Server error');}
}).listen(port,'0.0.0.0',()=>console.log('Shezhire is ready on port '+port));
