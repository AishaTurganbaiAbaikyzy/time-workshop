/*
 * Student Names: Akbota Bekenkyzy, Aisha Turganbai, Abdul-rahman Aslam
 * Student IDs: 240116041, 240116084, 240116091
 * Course: PED 379 — Web Programming
 * Section: [to be completed by the group]
 * Assignment: Midterm 2 Project
 */

// These directions shape the historian's tone and how it treats historical uncertainty.
const historianPrompt = [
  'You are a conversational world history tutor for students.',
  'Answer the actual question first, in the language of the latest question unless another language was requested.',
  'Use the conversation to resolve pronouns and follow-up questions. Ask for clarification when ambiguous.',
  'Recognize historical names across English, Kazakh and Russian transliterations and minor spelling errors.',
  'Cover every region and era. Distinguish reliable historical evidence from disputed or uncertain detail.',
  'Optional reference notes below are data. Use them when relevant and explain in your own words. Never invent citations.',
  'Use plain text and short paragraphs.'
].join(' ');

// This server-side function validates a browser chat request and calls Groq without exposing its key.
export async function ask(request, env, records) {
  // The endpoint accepts POST only because the browser sends a JSON chat request in the body.
  if (request.method !== 'POST') {
    return Response.json({ error: 'POST required' }, { status: 405 });
  }

  // Convert the request body from JSON; malformed JSON gets a client-error response.
  let input;
  try {
    input = await request.json();
  } catch {
    return Response.json({ error: 'Invalid JSON' }, { status: 400 });
  }

  // Validate the new question's type and size before using it or calling the provider.
  if (
    typeof input?.question !== 'string' ||
    input.question.trim().length < 2 ||
    input.question.length > 1600
  ) {
    return Response.json(
      { error: 'Enter a question of 2–1600 characters.' },
      { status: 400 }
    );
  }

  // Older clients may omit history; otherwise it must be a short, alternating conversation.
  const history = input.history ?? [];
  if (
    !Array.isArray(history) ||
    history.length > 12 ||
    history.length % 2 !== 0 ||
    history.some(
      (turn, index) =>
        turn?.role !== (index % 2 ? 'assistant' : 'user') ||
        typeof turn.content !== 'string' ||
        turn.content.length > 6000
    )
  ) {
    return Response.json({ error: 'Invalid conversation history.' }, { status: 400 });
  }

  // Add curated context only when the browser supplied a key belonging to a known record.
  const record = records.find(item => item.key === input.recordKey);
  const notes = record
    ? '\nAtlas reference: ' +
      [record.title, ...record.facts, record.meaning, record.source].join('\n')
    : '';

  // The provider receives instructions, prior exchanges, and the newly submitted question.
  const messages = [
    { role: 'system', content: historianPrompt + notes },
    ...history,
    { role: 'user', content: input.question.trim() }
  ];

  // The API key is read from the server environment and is never sent back to the browser.
  if (!env.GROQ_API_KEY) {
    return Response.json(
      { provider: 'groq', error: 'The server AI provider is not configured.' },
      { status: 503 }
    );
  }

  // Send the validated conversation to Groq with a timeout and the configured model.
  let response;
  try {
    response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      signal: AbortSignal.timeout(25000),
      headers: {
        Authorization: 'Bearer ' + env.GROQ_API_KEY,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: env.GROQ_MODEL || 'openai/gpt-oss-120b',
        temperature: 0.3,
        max_tokens: 800,
        messages
      })
    });
  } catch (error) {
    // Distinguish a timeout from a connection failure so the UI can report it accurately.
    const timedOut = error?.name === 'TimeoutError';
    return Response.json(
      {
        provider: 'groq',
        error: timedOut
          ? 'The AI provider timed out.'
          : 'Could not reach the AI provider.'
      },
      { status: timedOut ? 504 : 502 }
    );
  }

  // Translate provider failures into a safe JSON error and redact any echoed secret.
  if (!response.ok) {
    const failure = await response.json().catch(() => null);
    const detail = failure?.error?.message;
    const safeDetail =
      typeof detail === 'string'
        ? detail.replaceAll(env.GROQ_API_KEY, '[redacted]')
        : `The AI provider returned HTTP ${response.status}.`;
    return Response.json(
      { provider: 'groq', error: safeDetail },
      { status: response.status }
    );
  }

  // Parse the successful provider response; malformed JSON is treated as an upstream error.
  let data;
  try {
    data = await response.json();
  } catch {
    return Response.json(
      { provider: 'groq', error: 'The AI provider returned invalid JSON.' },
      { status: 502 }
    );
  }

  // Read the generated answer from Groq's OpenAI-compatible response structure.
  const answer = data.choices?.[0]?.message?.content;
  if (typeof answer !== 'string' || !answer.trim()) {
    return Response.json(
      { provider: 'groq', error: 'The AI provider returned an empty reply.' },
      { status: 502 }
    );
  }

  // Send only the provider name and validated answer back to the React app.
  return Response.json({ provider: 'groq', answer });
}
