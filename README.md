# Shezhire — World History Workshop

README — PED 379, Web Programming, Midterm 2 Project, SDU

> An educational web application for exploring world history through illustrated relics, year and person searches, and a conversational AI historian.

Section [add section]     Team Akbota Bekenkyzy, Aisha Turganbai and Abdul-rahman Aslam

Documentation draft based on the shared project structure, code excerpts and browser demonstrations. Complete the marked fields and verify the final repository before submission.

| Link | URL |
| --- | --- |
| GitHub repository | https://github.com/AishaTurganbaiAbaikyzy/time-workshop |
| Local application | http://localhost:5173 (while the local server is running) |
| Public live application | [Add the final deployed URL] |
| Design reference | [FigmaDesign](https://www.figma.com/design/7wRoDNGr9VO9N4P54pb71v/Untitled?node-id=0-1&t=jWxIL7ELsZhpZt38-1) |

## 1. Project Concept

Shezhire makes history accessible through exploration. Visitors choose an illustrated object in the Relic Cabinet, discover related facts, search for a year or historical figure, and ask follow-up questions in Ask the Historian. The project covers world history and includes Kazakhstan’s history and cultural figures.

The interface uses warm colors, wooden textures and a time-machine theme. Historical source links support further reading. AI responses support learning and require checking against reliable references.

## 2. Target Users

- School and university students researching historical events and people.

- Learners interested in Kazakhstan’s history alongside events from other regions.

- Visitors who prefer an interactive visual introduction and conversational explanations.

## 3. Feature Summary

- Relic Cabinet with six illustrated objects and a selected-object display.

- A journey button that cycles through facts related to the chosen object.

- Timeline search for events associated with a year.

- Historical Figures search for people, biographies and source links.

- Historical records and alternative spellings to help match names.

- Ask the Historian for open-ended questions and conversational follow-ups.

- A responsive interface with accessible navigation and form controls.

- Browser persistence is assigned to the frontend role. Confirm the stored values in the final React implementation.

## 4. Technology Stack

| Area | Technology |
| --- | --- |
| Interface | React and React DOM 19.2, JSX and semantic HTML |
| Styling | External styles.css, CSS Grid, Flexbox and media queries |
| Language | JavaScript ES modules |
| Build tooling | Vite 7 and @vitejs/plugin-react |
| Local server | Node.js, with project requirement >=22.9.0 |
| Historical data | Curated archive and Wikipedia API integration |
| AI | Groq integration through the application server |
| Collaboration | Git, GitHub and pull requests |

The requirements document mentions React in its overview, while its mandatory technical section specifies vanilla JavaScript. Confirm the instructor’s interpretation for this React version before final submission.

## 5. Project Structure

| File or folder | Purpose |
| --- | --- |
| index.html | HTML entry document and React mounting element |
| src/main.jsx | Creates the React root and imports the application and stylesheet |
| src/App.jsx | Application components, interactions, search and chat interface |
| styles.css | Visual design, component styles and responsive layouts |
| archive.js | Historical records, facts, aliases and references |
| assistant.js | Normalizes input and matches questions against record names and aliases |
| api.mjs | Server-side AI request handling and provider integration |
| server.mjs | Starts the local application server |
| build.mjs; vite.config.js | Build and packaging configuration |
| package.json; package-lock.json | Scripts, dependencies and dependency versions |
| hosting.json | Hosting configuration |
| assets/images/ | Relic illustrations and other project imagery |
| README.md; AGENTS.md; DEFENSE.md | Documentation, AI instructions and presentation preparation |
| .gitignore; local .env | Excluded files and local environment configuration |
| dist/; node_modules/ | Generated output and installed dependencies |

The shared update removed the earlier app.js and introduced src/App.jsx and src/main.jsx. The React files are the starting point for explaining the current interface.

## 6. Setup Instructions

### Install and start

Install Node.js 22.9.0 or newer. Clone the repository, enter the project folder and run the commands below one at a time.

```bash
git clone https://github.com/AishaTurganbaiAbaikyzy/time-workshop.git
cd time-workshop
npm install
npm run dev
```

On Windows PowerShell, npm.cmd install and npm.cmd run dev can be used. Open the address printed by the server. The demonstrated local server uses port 5173. Keep its terminal running while using the site.

### Configure the AI provider

Create a local .env file beside package.json and add the environment variables required by the current api.mjs. Aslam should document their exact names and the selected Groq model after checking that file. Keep actual secret values private. Restart the server after changing the environment.

One demonstrated laptop displayed “The server AI provider is not configured.” AI setup must therefore be verified on each presentation laptop.

### Build and update

```bash
npm run build
```

The supplied dev script runs the build and then starts server.mjs. After changing source files, stop the running server with Ctrl+C and run npm run dev again to rebuild. Before pulling team changes, commit or stash local work. From the repository folder, use git pull --ff-only origin main.

## 7. API Information

| Service | Purpose | Configuration |
| --- | --- | --- |
| Wikipedia | Retrieve additional historical information and biographies | Public historical-data requests. Confirm the exact endpoints in the current source. |
| Groq | Generate answers to history questions and follow-ups | Server-side provider credentials and model configuration |
| Application server | Receive browser requests and return responses | Local Node.js process started by npm run dev |

Historical search processes the submitted year or name and presents matching information with source links. The archive supplies curated facts and name variants. Verify which search routes use local records and which make live requests in the final src/App.jsx.

The intended AI flow is browser question, application server, Groq request, provider response, then a displayed answer. api.mjs owns provider communication. The browser should receive the result and display meaningful loading or error feedback.

## 8. Client-Side Form Validation

Review the year search, person search and AI question forms before submission. The exact accepted ranges and character limits must match the current code.

| Input | Validation to verify |
| --- | --- |
| Year | Required value, accepted numeric format, supported range and clear feedback |
| Historical figure | Trim whitespace, reject an empty name and handle no matching results |
| AI question | Reject empty or oversized input and show a useful message |
| All forms | Connected labels, controlled submission, visible errors and success feedback |

In React, use htmlFor and id to connect labels and controls. Explain how submit handlers prevent unwanted page navigation and how state updates display results. The server must also validate incoming AI requests.

## 9. Testing

The screenshots confirm a successful build and a local server starting on port 5173, a year search returning five results for 1969, and a visible AI configuration error. The team reported AI working on Aslam’s computer. A full test run of the current repository has not been independently verified for this document.

| Test | Expected result |
| --- | --- |
| Select each relic and repeat the journey action | Selected label updates and facts cycle correctly |
| Search for 1969 and another year | Relevant results and source links appear |
| Submit blank or invalid searches | Clear validation feedback |
| Search a person and an alternative spelling | Relevant match or clear empty state |
| Ask a question and then a follow-up | AI answers the question and retains relevant context |
| Run with missing AI configuration | Visible configuration error and recoverable interface |
| Test mobile width and keyboard navigation | Readable layout, reachable controls and visible focus |
| Build and inspect browser console | Build succeeds and unhandled application errors are addressed |

Record the tester, date, browser and actual outcome for each test. Add automated test commands and results only after the tests exist and have been run.

## 10. Security and Privacy

- Store AI credentials in local or hosting environment variables and check that .env is excluded from Git and submission archives.

- Review the repository history for accidentally committed secrets before publishing.

- Explain that AI questions and relevant conversation context are sent to the configured provider.

- Validate input on the server and handle provider failures without exposing credentials.

- Review how external data and AI text are rendered, and avoid inserting untrusted HTML.

- Document browser storage and how users clear stored history or preferences once verified in the implementation.

## 11. Accessibility and Responsiveness

- Use semantic page landmarks and a working skip-to-content link.

- Connect each form control to a readable label.

- Keep buttons and links usable by keyboard with visible focus.

- Provide descriptive alternative text for meaningful images.

- Expose loading, result and error messages accessibly.

- Check the cabinet, search results and chat on desktop and mobile screen sizes.

The shared screens show the skip link and responsive styling files. Keyboard behavior and accessibility attributes still require a final browser check.

## 12. Group Members and Individual Roles

| Member | Student ID | Role |
| --- | --- | --- |
| Aisha Turganbai | 240116084 | Frontend & UX Lead |
| Akbota Bekenkyzy | 240116041 | History & Search Lead |
| Abdul-rahman Aslam | 240116091 | AI, Backend & QA Lead |

The following responsibilities are the proposed team allocation. Confirm completed work against commits before presenting this table as individual contribution evidence.

### Aisha Turganbai — Frontend and user experience

- Own index.html, src/main.jsx, navigation and Workshop components in src/App.jsx.

- Coordinate overall styles.css, responsive layout, accessibility and image presentation.

- Review state, event handlers, relic selection, fact cycling and browser persistence.

- Document the design and test mobile layouts and keyboard interaction.

### Akbota Bekenkyzy — Historical data and search

- Own archive.js, assistant.js, and Timeline and People components in src/App.jsx.

- Check historical facts, source links and alternative spellings.

- Review input normalization, record matching, search validation and result states.

- Style search/results components and test valid, invalid and empty searches.

### Abdul-rahman Aslam — AI, backend and deployment

- Own api.mjs, server.mjs, and the AI chat components in src/App.jsx.

- Manage build.mjs, vite.config.js, package scripts and hosting configuration.

- Configure Groq, protect secrets and review request validation and provider errors.

- Document setup and test chat follow-ups, missing configuration and builds.

### Shared responsibilities and contribution evidence

Each member reviews the full codebase, tests another member’s feature and prepares for the individual oral defense. Each person should explain input, processing, output and error handling, and make a small live modification in their area.

Commit history
https://github.com/AishaTurganbaiAbaikyzy/time-workshop/commits/main
Contributors
https://github.com/AishaTurganbaiAbaikyzy/time-workshop/graphs/contributors

Source-file headers now use the supplied team names and IDs. Add the section number to the headers once it is confirmed.

## 13. AI Usage Disclosure Statement

ChatGPT/Codex assisted with project planning, interface and code suggestions, explanations, Git troubleshooting, role allocation and preparation of this document. GitHub Copilot was used in VS Code. Shared screenshots show Copilot troubleshooting and an AI integration session, as well as authentication failures. The team should record which Copilot suggestions it actually applied.

| Area | AI assistance to disclose | Team responsibility |
| --- | --- | --- |
| Planning and design | Feature planning, visual direction and role suggestions | Choose the concept and approve the final design |
| Implementation | Suggested code and changes to interface, search and chat | Review, understand, adapt and test applied code |
| Debugging | Git, server startup and provider-configuration guidance | Run checks and confirm the actual outcomes |
| Documentation | README drafting and technical explanations | Complete missing details and verify all claims |

AGENTS.md should document the instructions used for AI-assisted development. Each member must understand and be able to modify submitted code. Instructor approval for the tools used should be checked against the course policy.

## 14. Requirements Checklist

| Requirement | Current documentation status |
| --- | --- |
| Semantic HTML and external CSS | Files present, final semantic review needed |
| React versus vanilla JavaScript requirement | React version present, instructor clarification needed |
| Responsive layout and accessibility | Included in frontend scope, final testing needed |
| Custom client-side validation | Review current handlers and limits |
| REST API integration and JSON handling | Historical search demonstrated, verify final routes |
| Loading, success, empty and error states | Search and error examples observed, check every state |
| AI configuration | Reported working on Aslam’s device, missing on another device |
| Secret protection | Check .gitignore, repository history and final ZIP |
| Source-file student headers | Team names and IDs added; section number still needs completion |
| README, AGENTS and defense notes | Files listed, confirm their final content |
| AI disclosure | Included here, reconcile with actual usage |
| Contribution evidence | Repository history available, link individual work |
| Design link and public repository access | Complete and verify before submission |
| Moodle ZIP | Prepare from the same final commit as GitHub |

## 15. Known Limitations

- Live historical information and AI responses depend on network and provider availability.

- AI can produce inaccurate historical claims, so important details need source verification.

- The demonstrated 1969 search returned five January events. Selecting important events across the whole year remains a quality check.

- The curated archive covers a limited collection, and spelling variations can affect matching.

- Local AI access depends on each machine’s server configuration.

- The public deployment URL, design reference, full student details and final test evidence remain to be completed.
