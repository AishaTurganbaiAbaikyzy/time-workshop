# Five-minute demonstration

1. Introduce the World History Workshop as a tool for secondary-school and university students. Compare the cabinet to the design reference, show the single-column layout on a phone, and refresh to demonstrate saved cabinet progress.
2. Pick the compass and launch a journey to Ibn Battuta. Show the related source, then open the full timeline.
3. Submit an empty search, then look up 1789. Explain the custom validation message and the English encyclopedia request in the Network panel.
4. Open Ask AI and ask “Шоқан Уәлиханов қалай қайтыс болды?” Follow with “Ол неше жаста еді?” Refresh to show that the chat remains, then start a new chat and compare two world events. A configured Groq server key is needed for a live answer. Test the key before presenting.
5. Each group member shows one real commit and explains one implementation decision.

## Oral defense

- What stops the form from reloading? The React onSubmit handler calls event.preventDefault().
- What does fetch return? A Promise resolving to a Response. The code checks response.ok before reading JSON.
- How do late search responses get ignored? The result must match the current search request sequence.
- How does a follow-up work? Each successful exchange contributes one user and one assistant turn. The next model request includes the last six exchanges in order.
- Where is the difference between an exhibit and an AI answer? archive.js exports researched exhibits. The model receives a question and generates its reply at request time. Provider errors surface in the chat.
- Where do the API keys live? The Groq key is read only by the server.
- How is third-party output rendered safely? React renders Wikipedia snippets and model replies as text rather than injecting HTML.
