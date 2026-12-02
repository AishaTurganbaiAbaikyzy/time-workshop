/*
 * Student Names: Akbota Bekenkyzy, Aisha Turganbai, Abdul-rahman Aslam
 * Student IDs: 240116041, 240116084, 240116091
 * Course: PED 379 — Web Programming
 * Section: [to be completed by the group]
 * Assignment: Midterm 2 Project
 */

import { ARCHIVE } from '../archive.js';
import { ask } from '../api.mjs';

// Vercel invokes this Web Standard handler for requests to /api/ask.
export default {
  fetch(request) {
    // Reuse the shared API logic and provide secrets only from Vercel's server environment.
    return ask(request, process.env, ARCHIVE);
  }
};
