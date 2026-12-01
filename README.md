# Shezhire · World History Workshop

An English-language educational history game for PED 379 Midterm 2. Pick an illustrated relic, explore a year or historical figure, or ask a conversational AI historian in English, Kazakh or another language.

## Run locally

Install Node.js 22.9 or later. Open a terminal in this folder, run `npm start`, and open http://localhost:5173. No npm package installation is required. Run `npm run build` to rebuild the Worker. The private demo is at https://shezhire-dala-atlasy.foamy-whale-3232.chatgpt.site.

## How it works

- The cabinet links six illustrated objects to entries in the atlas. The illustrations are symbolic. Use the Timeline and People navigation to browse the full collection.
- The search form checks input before sending a request. Curated entries show historical context and source links. English Wikipedia supplies additional summaries and a live search beyond the collection. Loading, empty, error and success states are shown in the page.
- Ask AI sends the actual question and the last six completed exchanges to a generative model. Optional atlas reference notes can help disambiguate names. An answer can draw on the model's broader knowledge. The chat can discuss topics outside the collection, compare events and respond to follow-up questions. Related atlas links identify background reading. AI output can contain errors.
- By default the visitor connects a Puter account to send questions. This uses that account’s allowance and is subject to Puter's terms and availability. The browser loads the official SDK only when needed. On provider failure the interface offers a retry. New chat clears the conversation from the tab.
- For a classroom deployment with a server-side Groq key, copy .env.example to .env, set GROQ_API_KEY and restart. For hosting, set the same secret in the hosting environment. GROQ_MODEL can override the default model. With a working Groq key the visitor does not need Puter. Never place a key in app.js, Git or the Moodle ZIP.
- APIs: English MediaWiki Action API and Wikipedia REST summaries, Groq Chat Completions and Puter AI Chat. See https://docs.puter.com/AI/chat/ and https://docs.puter.com/user-pays-model/.

## Project files

index.html defines the accessible interface. styles.css implements the cabinet, screen, buttons and responsive layouts. app.js handles forms, navigation, conversation state and REST requests. archive.js stores the world history exhibits and references. assistant.js matches names and aliases for reference lookup. api.mjs validates chat input and prepares the model conversation. server.mjs runs the application locally. build.mjs packages the same application for deployment. design-reference.pdf is an exported design reference. DEFENSE.md contains a five-minute walkthrough.

## Group and contribution evidence

| Member | Suggested responsibility | Actual evidence |
|---|---|---|
| Батырханұлы Бекжан | Responsive design and accessibility | Add personal commit links |
| Байсалбаев Нұртолған | History research and API integration | Add personal commit links |
| Қырғызбай Зарина | Validation, chat and testing | Add personal commit links |

Confirm the roster, student IDs and section. Record actual contributions, the public group GitHub URL and reviewed commits before Moodle submission. Export the final ZIP from the same commit. Confirm instructor approval for the API choices and external AI provider SDK.

## AI disclosure

ChatGPT/Codex helped design the interface, generate the illustrated relics, research the exhibits, write the application, implement live chat and produce the design reference and documentation. GitHub Copilot use is not claimed for this version. Each student must review, test and understand the implementation, and document their own changes and actual use of AI tools.
