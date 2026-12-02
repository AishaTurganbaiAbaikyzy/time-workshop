/*
 * Student Names: Akbota Bekenkyzy, Aisha Turganbai, Abdul-rahman Aslam
 * Student IDs: 240116041, 240116084, 240116091
 * Course: PED 379 — Web Programming
 * Section: [to be completed by the group]
 * Assignment: Midterm 2 Project
 */
import http from 'node:http';
import worker from './dist/server/index.js';

// Support both --port <number> and the hosting platform's PORT variable.
const portArg = process.argv.indexOf('--port');
const port = Number(portArg >= 0 ? process.argv[portArg + 1] : process.env.PORT || 5173);

// The Node server adapts incoming HTTP traffic to the Worker-style handler.
http.createServer(async (incoming, outgoing) => {
  try {
    // Collect the incoming body while enforcing an 8 KB request-size limit.
    const buffers = [];
    let size = 0;
    for await (const chunk of incoming) {
      size += chunk.length;
      if (size > 8192) {
        outgoing.writeHead(413).end();
        return;
      }
      buffers.push(chunk);
    }

    // Convert Node's HTTP request into the Web Request format expected by the app handler.
    const request = new Request(new URL(incoming.url, 'http://localhost'), {
      method: incoming.method,
      headers: incoming.headers,
      body: buffers.length ? Buffer.concat(buffers) : undefined
    });

    // Pass environment variables (including the private Groq key) to the server handler.
    const response = await worker.fetch(request, process.env);

    // Copy status, headers, and body from the Web Response to Node's HTTP response.
    outgoing.writeHead(response.status, Object.fromEntries(response.headers));
    outgoing.end(Buffer.from(await response.arrayBuffer()));
  } catch {
    // Keep unexpected internal details out of the public response.
    outgoing.writeHead(500).end('Server error');
  }
}).listen(port, '0.0.0.0', () => {
  // Listen on all network interfaces and print the port for local development.
  console.log('Shezhire is ready on port ' + port);
});
