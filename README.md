<!--
  Student Names: Батырханұлы Бекжан, Байсалбаев Нұртолған, Қырғызбай Зарина
  Student IDs: [to be completed by the group]
  Course: PED 379 — Web Programming
  Section: [Section number]
  Assignment: Midterm 2 Project
-->

# Shezhire — World History Workshop

Shezhire is an interactive world history atlas for students. Explore historical people and years, follow short journeys through illustrated relics, or ask a multilingual AI historian follow-up questions. The React interface uses a server-side Groq integration, researched atlas entries, and English Wikipedia for searches beyond the collection.

## Live Application

Run locally using the setup steps below. A private demo is available at [Shezhire](https://shezhire-dala-atlasy.foamy-whale-3232.chatgpt.site).

## Features

- **Relic Cabinet:** Select an illustrated object and reveal its short sequence of historical facts.
- **History Atlas:** Browse curated timeline and people entries with named sources and contextual notes.
- **Wikipedia Search:** Search for years and historical figures beyond the curated collection. Search input is validated and loading, empty, success, and error states are shown.
- **AI Historian:** Ask questions in English, Kazakh, or another language. The server sends the question, up to six completed exchanges, and optional atlas notes to Groq. Provider failures are reported in the chat.
- **Refresh Persistence:** The selected relic and progress, search mode/query/results, chat draft, and conversation are saved in this browser and restored after a refresh.
- **Responsive Layout:** The cabinet and atlas adapt to mobile and desktop screens.

## Setup

1. Install Node.js 22.9 or later.
2. Open a terminal in the project folder and install dependencies:
   ```bash
   npm install
   ```
3. Create a local environment file from the example. In PowerShell:
   ```powershell
   Copy-Item .env.example .env
   ```
   Add your Groq key to `.env`:
   ```env
   GROQ_API_KEY=your_groq_api_key
   GROQ_MODEL=openai/gpt-oss-120b
   ```
   `GROQ_MODEL` is optional; the server uses `openai/gpt-oss-120b` by default. AI chat requires a working key.
4. Start the app:
   ```bash
   npm start
   ```
   Open http://127.0.0.1:5173. Keep using the same host and port to access the same browser-saved data.
5. To build the client and Worker bundle without starting the server:
   ```bash
   npm run build
   ```

## APIs

- **Wikipedia Action API:** `https://en.wikipedia.org/w/api.php` supplies event lists and person summaries for searches not covered by the curated atlas.
- **Groq Chat Completions:** `https://api.groq.com/openai/v1/chat/completions` generates AI historian replies. The API key is sent only from the server.

## Security & Privacy

- Keep `GROQ_API_KEY` in the ignored `.env` file locally or in the hosting environment. `.env.example` contains no secret. Never put keys in client code, Git, or the Moodle submission.
- Cabinet progress, search data, chat drafts, and chat messages are stored in browser `localStorage`. This data belongs to the current browser and site origin; it does not sync across devices or hostnames.
- When a chat message is submitted, the question and recent conversation are sent to Groq. Search queries are sent to Wikipedia.
- Wikipedia and AI responses are rendered as text. AI-generated historical answers may be inaccurate; verify important claims against the cited sources.

## Project Structure

- [`src/App.jsx`](./src/App.jsx) — React interface, searches, cabinet, chat, and browser persistence.
- [`src/main.jsx`](./src/main.jsx) — React application entry point.
- [`styles.css`](./styles.css) — External responsive styles.
- [`archive.js`](./archive.js) — Curated historical records and source references.
- [`assistant.js`](./assistant.js) — Name and alias matching for atlas records.
- [`api.mjs`](./api.mjs) — Server-side AI request validation and Groq integration.
- [`server.mjs`](./server.mjs) — Local HTTP server.
- [`vite.config.js`](./vite.config.js), [`build.mjs`](./build.mjs) — React client build and Worker packaging.

## Group Members and Contributions

| Name | Student ID | Role | Main Contributions |
|---|---|---|---|
| [Name to be added] | [ID to be added] | Frontend & UX Lead | React interface, accessible interactions, responsive styling, and browser persistence |
| [Name to be added] | [ID to be added] | History & Research Lead | Curated timeline and people entries, source checks, relic facts, and historical aliases |
| [Name to be added] | [ID to be added] | Backend & QA Lead | Groq API and server configuration, input/error handling, build/deployment, and testing |

Replace the name and ID placeholders when available. Confirm role assignments with the group, then record each member's actual completed contributions and commit links before submission. Add the group repository URL; do not claim work that a member did not do.

## AI Disclosure

AI tools used on this project include ChatGPT/Codex and Copilot SDK in VS Code. Students should document any additional tools they use.

| Area | AI assistance | Human review or evidence to add |
|---|---|---|
| Interface and historical content | ChatGPT/Codex assisted with interface design, exhibit research, and application content. | Group members should verify historical details against the listed sources and record their own edits. |
| React migration and persistence | Copilot SDK in VS Code assisted with the React conversion, build integration, browser persistence, and verification. | Group members should review the code, test the app, and add their actual contributions and commit links. |
| Submission | AI tools helped prepare project documentation. | The group must confirm the roster, student IDs, section, and all contribution evidence. |
