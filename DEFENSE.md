# Five-minute demonstration

1. Introduce the World History Workshop as a tool for secondary-school and university students. Compare the cabinet to the design reference and show the single-column layout on a phone.
2. Pick the compass and launch a journey to Ibn Battuta. Show the related source, then open the full timeline.
3. Submit an empty search, then look up 1789. Explain the custom validation message and the English encyclopedia request in the Network panel.
4. Open Ask AI and ask “Шоқан Уәлиханов қалай қайтыс болды?” Follow with “Ол неше жаста еді?” Then start a new chat and compare two world events. A Puter login or configured Groq server key is needed for a live answer. Test the chosen account before presenting.
5. Each group member shows one real commit and explains one implementation decision.

## Oral defense

- What stops the form from reloading? The submit listener calls event.preventDefault().
- What does fetch return? A Promise resolving to a Response. The code checks response.ok before reading JSON.
- How do late search responses get ignored? The result must match the current searchVersion.
- How does a follow-up work? Each successful exchange contributes one user and one assistant turn. The next model request includes the last six exchanges in order.
- Where is the difference between an exhibit and an AI answer? archive.js contains researched exhibits. The model receives a question and generates its reply at request time. Model errors surface as an error state.
- Where do the API keys live? The optional Groq key is read only by the server. A visitor connects their own Puter account in the alternative browser flow.
- Why textContent? Source snippets and model responses are rendered as text.
