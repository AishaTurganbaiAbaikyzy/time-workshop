/*
 * Student Names: Akbota Bekenkyzy, Aisha Turganbai, Abdul-rahman Aslam
 * Student IDs: 240116041, 240116084, 240116091
 * Course: PED 379 — Web Programming
 * Section: [to be completed by the group]
 * Assignment: Midterm 2 Project
 */
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Configure Vite to compile the React interface into the directory used by build.mjs.
export default defineConfig({
  // The React plugin transforms JSX and enables the Vite React development features.
  plugins: [react()],
  build: {
    // Keep generated browser assets separate from the server bundle.
    outDir: 'dist/client',
    // Remove stale files so deleted assets do not remain in later builds.
    emptyOutDir: true
  }
});
