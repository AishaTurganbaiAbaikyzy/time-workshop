/*
 * Student Names: Akbota Bekenkyzy, Aisha Turganbai, Abdul-rahman Aslam
 * Student IDs: 240116041, 240116084, 240116091
 * Course: PED 379 — Web Programming
 * Section: [to be completed by the group]
 * Assignment: Midterm 2 Project
 */
import { useEffect, useRef, useState } from 'react';
import ARCHIVE from '../archive.js';
import { matchRecord } from '../assistant.js';
import relic1 from '../assets/images/relic-1.png';
import relic2 from '../assets/images/relic-2.png';
import relic3 from '../assets/images/relic-3.png';
import relic4 from '../assets/images/relic-4.png';
import relic5 from '../assets/images/relic-5.png';
import relic6 from '../assets/images/relic-6.png';

const relics = [
  {
    name: 'National flag',
    image: relic1,
    year: '1992',
    title: 'Kazakhstan adopts its national flag',
    facts: [
      'On 4 June 1992, Kazakhstan adopted its blue flag with a golden sun and a soaring eagle.',
      'The golden sun appears above the eagle in the centre of the flag.',
      'A vertical band near the flagpole features a traditional Kazakh ornament.'
    ]
  },
  {
    name: 'Poet’s quill',
    image: relic2,
    year: '1845–1904',
    title: 'Abai Qunanbaiuly',
    facts: [
      'Through his poems and Book of Words, Abai asked readers to think about education, work and character.',
      'Abai translated works by Pushkin and Lermontov into Kazakh.',
      'Abai was also a composer. One of his best-known songs is Közimniñ qarasy.'
    ]
  },
  {
    name: 'Traveller’s compass',
    image: relic3,
    year: '1325',
    title: 'Ibn Battuta begins his travels',
    facts: [
      'Ibn Battuta left Tangier for a pilgrimage to Mecca. That journey became the beginning of decades of travel across Africa and Asia.',
      'Ibn Battuta reached India and worked as a judge in Delhi.',
      'After returning to Morocco, he told the story of his travels to Ibn Juzayy, who wrote down the account known as the Rihla.'
    ]
  },
  {
    name: 'Space rocket',
    image: relic4,
    year: '1961',
    title: 'The first human in orbit',
    facts: [
      'On 12 April 1961, Yuri Gagarin launched from Baikonur aboard Vostok 1 and completed one orbit of Earth.',
      'Gagarin’s entire Vostok 1 flight lasted about 108 minutes.',
      'Before landing, Gagarin ejected from the capsule and descended by parachute.'
    ]
  },
  {
    name: 'Tenge coins',
    image: relic5,
    year: '1993',
    title: 'Kazakhstan introduces the tenge',
    facts: [
      'On 15 November 1993, Kazakhstan introduced the tenge as its national currency.',
      'One tenge is divided into 100 tiyn.',
      'Kazakhstan’s first tenge banknotes featured historical figures, including the poet Abai.'
    ]
  },
  {
    name: 'Printed book',
    image: relic6,
    year: 'Around 1455',
    title: 'The Gutenberg Bible',
    facts: [
      'In Mainz, Johannes Gutenberg’s workshop produced a Bible using movable metal type. The technique helped printers make many copies of the same text.',
      'It is also called the 42-line Bible because most pages have 42 lines in each column.',
      'Some copies were decorated by hand after printing, so individual copies could look different.'
    ]
  }
];

const yearRecords = ARCHIVE.filter(record => record.kind === 'year');
const personRecords = ARCHIVE.filter(record => record.kind === 'person');
const featuredRecords = ['1789', '1969', '1991']
  .map(year => yearRecords.find(record => record.key === year))
  .filter(Boolean);

const personAliases = new Map([
  ['шоқан', 'Shoqan Walikhanov'],
  ['шокан', 'Shoqan Walikhanov'],
  ['шоқан уәлиханов', 'Shoqan Walikhanov'],
  ['шокан уәлиханов', 'Shoqan Walikhanov'],
  ['шокан уалиханов', 'Shoqan Walikhanov'],
  ['абай', 'Abai Qunanbaiuly'],
  ['абай құнанбайұлы', 'Abai Qunanbaiuly']
]);

const sampleQueries = {
  year: ['1789', '1969'],
  person: ['Abai', 'Marie Curie']
};

// Versioned browser-storage key; the same key is used when restoring and saving app state.
const STORAGE_KEY = 'shezhire-history-atlas:v1';
// Keep the visible chat log bounded independently from the shorter AI context window.
const MAX_TRANSCRIPT_MESSAGES = 60;

function currentPage() {
  const route = window.location.hash.slice(1);
  return ['timeline', 'people', 'ai'].includes(route) ? route : 'home';
}

// Reject malformed or oversized saved chat arrays before restoring them to the interface.
function validMessages(messages, maximum, maxContentLength) {
  return Array.isArray(messages) &&
    messages.length <= maximum &&
    messages.every(message =>
      message &&
      (message.role === 'user' || message.role === 'assistant') &&
      typeof message.content === 'string' &&
      message.content.length <= maxContentLength &&
      (message.error === undefined || typeof message.error === 'boolean')
    );
}

function restoreSearchResult(saved) {
  if (!saved || typeof saved !== 'object') return null;
  if (saved.type === 'curated' && typeof saved.recordKey === 'string') {
    const record = ARCHIVE.find(item => item.key === saved.recordKey);
    return record ? { type: 'curated', record } : null;
  }
  if (saved.type === 'year' &&
      typeof saved.year === 'string' &&
      /^[1-9]\d{0,3}$/.test(saved.year) &&
      Number(saved.year) <= new Date().getFullYear() &&
      Array.isArray(saved.events) &&
      saved.events.length <= 5 &&
      saved.events.every(event => typeof event === 'string' && event.length <= 5000)) {
    return { type: 'year', year: saved.year, events: saved.events };
  }
  if (saved.type === 'people' &&
      typeof saved.name === 'string' &&
      saved.name.length <= 80 &&
      Array.isArray(saved.pages) &&
      saved.pages.length <= 3 &&
      saved.pages.every(page =>
        page &&
        typeof page.title === 'string' &&
        page.title.length <= 250 &&
        typeof page.extract === 'string' &&
        page.extract.length <= 5000 &&
        Number.isFinite(page.index)
      )) {
    return { type: 'people', name: saved.name, pages: saved.pages };
  }
  return null;
}

function readStoredState() {
  const defaults = {
    selectedRelicIndex: -1,
    factIndex: 0,
    journeyFactIndex: null,
    searchMode: 'year',
    query: '',
    searchStatus: '',
    searchResult: null,
    chatText: '',
    chatTranscript: [],
    chatHistory: [],
    chatRecordKey: ''
  };
  let serialized;
  try {
    serialized = window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return { ...defaults, warning: 'Browser storage is unavailable; changes cannot be saved.' };
  }
  if (serialized === null) return { ...defaults, warning: '' };

  try {
    const saved = JSON.parse(serialized);
    if (!saved || saved.version !== 1) {
      return { ...defaults, warning: 'Saved data has an unsupported format and could not be restored.' };
    }

    let warning = '';
    const selectedRelicIndex = Number.isInteger(saved.selectedRelicIndex) &&
      saved.selectedRelicIndex >= 0 &&
      saved.selectedRelicIndex < relics.length ? saved.selectedRelicIndex : -1;
    const selectedRelic = relics[selectedRelicIndex];
    const factIndex = selectedRelic &&
      Number.isInteger(saved.factIndex) &&
      saved.factIndex >= 0 &&
      saved.factIndex < selectedRelic.facts.length ? saved.factIndex : 0;
    const journeyFactIndex = selectedRelic &&
      Number.isInteger(saved.journeyFactIndex) &&
      saved.journeyFactIndex >= 0 &&
      saved.journeyFactIndex < selectedRelic.facts.length ? saved.journeyFactIndex : null;
    if (saved.selectedRelicIndex !== selectedRelicIndex ||
        (selectedRelic && saved.factIndex !== factIndex) ||
        (saved.journeyFactIndex !== null && saved.journeyFactIndex !== journeyFactIndex)) {
      warning = 'Some saved progress could not be restored.';
    }

    const searchMode = saved.searchMode === 'person' ? 'person' : 'year';
    const queryLimit = searchMode === 'year' ? 4 : 80;
    const query = typeof saved.query === 'string' && saved.query.length <= queryLimit ? saved.query : '';
    const searchResult = restoreSearchResult(saved.searchResult);
    let searchStatus = typeof saved.searchStatus === 'string' ? saved.searchStatus.slice(0, 250) : '';
    if (/^(Looking up|Searching for)/.test(searchStatus)) {
      searchStatus = 'The previous search was interrupted. Submit again to retry.';
    }
    if (saved.searchResult && !searchResult) warning = 'Some saved data could not be restored.';

    // Chat history is the bounded user/assistant exchange list sent with the next AI question.
    const historyIsValid = validMessages(saved.chatHistory, 12, 12000) &&
      saved.chatHistory.length % 2 === 0 &&
      saved.chatHistory.every((message, index) => message.role === (index % 2 ? 'assistant' : 'user'));
    const chatHistory = historyIsValid ? saved.chatHistory : [];
    if (!historyIsValid && saved.chatHistory?.length) {
      warning = 'Some saved chat data could not be restored.';
    }
    // The transcript is what the UI displays; unlike chatHistory, it can also contain error notices.
    let chatTranscript = validMessages(saved.chatTranscript, MAX_TRANSCRIPT_MESSAGES, 12000)
      ? saved.chatTranscript
      : [];
    if (saved.chatTranscript && chatTranscript.length === 0 && saved.chatTranscript.length > 0) {
      warning = 'Some saved chat data could not be restored.';
    }
    // A final user message with no reply means refresh interrupted an unfinished request.
    if (chatTranscript.at(-1)?.role === 'user') {
      chatTranscript = [
        ...chatTranscript,
        { role: 'assistant', content: 'This request was interrupted by a refresh. Please send it again.', error: true }
      ].slice(-MAX_TRANSCRIPT_MESSAGES);
    }

    const validRecordKey = typeof saved.chatRecordKey === 'string' &&
      ARCHIVE.some(record => record.key === saved.chatRecordKey);
    const chatText = typeof saved.chatText === 'string' && saved.chatText.length <= 1600
      ? saved.chatText
      : '';
    return {
      selectedRelicIndex,
      factIndex,
      journeyFactIndex,
      searchMode,
      query,
      searchStatus,
      searchResult,
      chatText,
      chatTranscript,
      chatHistory,
      chatRecordKey: validRecordKey ? saved.chatRecordKey : '',
      warning
    };
  } catch {
    return { ...defaults, warning: 'Saved browser data could not be read; starting with a fresh session.' };
  }
}

async function requestWikipedia(parameters) {
  const params = new URLSearchParams({
    format: 'json',
    formatversion: '2',
    origin: '*',
    ...parameters
  });
  const response = await fetch('https://en.wikipedia.org/w/api.php?' + params);
  if (!response.ok) throw new Error('Wikipedia request failed.');
  const data = await response.json();
  if (data.error) {
    if (data.error.code === 'missingtitle') return null;
    throw new Error('Wikipedia could not complete the search.');
  }
  return data;
}

async function getYearEvents(year) {
  const article = await requestWikipedia({
    action: 'parse',
    page: year,
    prop: 'sections',
    redirects: '1'
  });
  const sections = article?.parse?.sections ?? [];
  const eventsSection = sections.find(section => section.line.trim().toLowerCase() === 'events');
  if (!eventsSection) return [];

  const data = await requestWikipedia({
    action: 'parse',
    page: article.parse.title,
    section: eventsSection.index,
    prop: 'text'
  });
  const html = data?.parse?.text;
  if (!html) return [];

  const page = new DOMParser().parseFromString(html, 'text/html');
  page.querySelectorAll('sup.reference, .navbox, .reflist, table').forEach(element => element.remove());
  return Array.from(page.querySelectorAll('li'))
    .filter(item => !item.querySelector('ul, ol'))
    .map(item => item.textContent.trim())
    .filter(text => text.length > 20)
    .slice(0, 5);
}

function sourceUrl(title) {
  return 'https://en.wikipedia.org/wiki/' + encodeURIComponent(title.replaceAll(' ', '_'));
}

function SourceLink({ title, children = 'Read on Wikipedia' }) {
  return (
    <a href={sourceUrl(title)} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

function RecordCard({ record, onOpen }) {
  return (
    <button className="card" type="button" onClick={() => onOpen(record)}>
      <span className="date">{record.key}</span>
      <strong>{record.title}</strong>
      <small>{record.era}</small>
    </button>
  );
}

function CuratedResult({ record, onAsk }) {
  return (
    <article className="result">
      <p className="eyebrow"><i /> ATLAS RECORD · {record.era}</p>
      <h2>{record.title}</h2>
      <ul>{record.facts.map(fact => <li key={fact}>{fact}</li>)}</ul>
      <p>{record.meaning}</p>
      <div className="sourceList">
        {record.sources.map(source => (
          <a href={source.url} target="_blank" rel="noopener noreferrer" key={source.url}>
            {source.name}
          </a>
        ))}
      </div>
      <button className="solid" type="button" onClick={() => onAsk(record)}>
        Ask AI about this
      </button>
    </article>
  );
}

function SearchResult({ result, onAsk }) {
  if (!result) return null;
  if (result.type === 'curated') return <CuratedResult record={result.record} onAsk={onAsk} />;

  if (result.type === 'year') {
    return (
      <article className="result">
        <p className="eyebrow"><i /> WIKIPEDIA · {result.year}</p>
        <h2>Events of {result.year}</h2>
        <ul>{result.events.map((event, index) => <li key={`${index}-${event}`}>{event}</li>)}</ul>
        <SourceLink title={result.year} />
      </article>
    );
  }

  return (
    <section className="result" aria-label={`Wikipedia articles matching ${result.name}`}>
      <p className="eyebrow"><i /> WIKIPEDIA · {result.name}</p>
      <div className="personResults">
        {result.pages.map(page => (
          <article className="person-card" key={page.title}>
            <h2>{page.title}</h2>
            <p>{page.extract?.trim() || 'Open the article to read more.'}</p>
            <SourceLink title={page.title} />
          </article>
        ))}
      </div>
    </section>
  );
}

function App() {
  const [storedState] = useState(readStoredState);
  const [page, setPage] = useState(currentPage);
  const [selectedRelicIndex, setSelectedRelicIndex] = useState(storedState.selectedRelicIndex);
  const [factIndex, setFactIndex] = useState(storedState.factIndex);
  const [journeyFactIndex, setJourneyFactIndex] = useState(storedState.journeyFactIndex);
  const [searchMode, setSearchMode] = useState(storedState.searchMode);
  const [query, setQuery] = useState(storedState.query);
  const [searchStatus, setSearchStatus] = useState(storedState.searchStatus);
  const [searchResult, setSearchResult] = useState(storedState.searchResult);
  // Keep the editable draft, visible transcript, provider context, and busy/status UI separate.
  const [chatText, setChatText] = useState(storedState.chatText);
  const [chatTranscript, setChatTranscript] = useState(storedState.chatTranscript);
  const [chatHistory, setChatHistory] = useState(storedState.chatHistory);
  const [chatStatus, setChatStatus] = useState('');
  const [chatBusy, setChatBusy] = useState(false);
  const [chatRecordKey, setChatRecordKey] = useState(storedState.chatRecordKey);
  const [storageWarning, setStorageWarning] = useState(storedState.warning);
  const searchSequence = useRef(0);
  const journeyFact = journeyFactIndex === null || selectedRelicIndex < 0
    ? null
    : {
        relic: relics[selectedRelicIndex],
        index: journeyFactIndex,
        fact: relics[selectedRelicIndex].facts[journeyFactIndex]
      };

  useEffect(() => {
    const handleHashChange = () => setPage(currentPage());
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Save the chat along with other app state so a refresh restores its draft and conversation.
  useEffect(() => {
    const savedResult = searchResult?.type === 'curated'
      ? { type: 'curated', recordKey: searchResult.record.key }
      : searchResult;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({
        version: 1,
        selectedRelicIndex,
        factIndex,
        journeyFactIndex,
        searchMode,
        query,
        searchStatus,
        searchResult: savedResult,
        chatText,
        // Keep only recent messages to bound browser storage and the next provider request.
        chatTranscript: chatTranscript.slice(-MAX_TRANSCRIPT_MESSAGES),
        chatHistory: chatHistory.slice(-12),
        chatRecordKey
      }));
    } catch {
      setStorageWarning('Browser storage is full or unavailable; changes may not persist after refresh.');
    }
  }, [
    selectedRelicIndex,
    factIndex,
    journeyFactIndex,
    searchMode,
    query,
    searchStatus,
    searchResult,
    chatText,
    chatTranscript,
    chatHistory,
    chatRecordKey
  ]);

  function navigate(nextPage) {
    setPage(nextPage);
    window.location.hash = nextPage;
    window.scrollTo(0, 0);
  }

  function changeSearchMode(mode) {
    searchSequence.current += 1;
    setSearchMode(mode);
    setQuery('');
    setSearchStatus('');
    setSearchResult(null);
  }

  function chooseRelic(index) {
    setSelectedRelicIndex(index);
    setFactIndex(0);
    setJourneyFactIndex(null);
  }

  function advanceJourney() {
    if (selectedRelicIndex < 0) return;
    const relic = relics[selectedRelicIndex];
    setJourneyFactIndex(factIndex);
    setFactIndex((factIndex + 1) % relic.facts.length);
  }

  function openRecord(record) {
    setSearchMode(record.kind);
    setQuery(record.key);
    setSearchResult({ type: 'curated', record });
    setSearchStatus(`Showing the atlas record for ${record.title}.`);
    setChatRecordKey(record.key);
    navigate('home');
  }

  async function handleSearch(event) {
    event.preventDefault();
    const requestId = ++searchSequence.current;
    const value = query.trim().replace(/\s+/g, ' ');
    setSearchResult(null);

    if (searchMode === 'year') {
      const currentYear = new Date().getFullYear();
      if (!/^[1-9]\d{0,3}$/.test(value) || Number(value) > currentYear) {
        setSearchStatus(`Enter a year from 1 to ${currentYear}.`);
        return;
      }

      const record = yearRecords.find(item => item.key === value || item.aliases.includes(value));
      if (record) {
        setSearchResult({ type: 'curated', record });
        setSearchStatus(`Showing the atlas record for ${value}.`);
        setChatRecordKey(record.key);
        return;
      }

      setSearchStatus(`Looking up events from ${value}…`);
      try {
        const events = await getYearEvents(value);
        if (requestId !== searchSequence.current) return;
        if (!events.length) {
          setSearchStatus(`No events list was found for ${value}. Try another year.`);
          return;
        }
        setSearchResult({ type: 'year', year: value, events });
        setSearchStatus(`Showing ${events.length} events.`);
      } catch {
        if (requestId === searchSequence.current) {
          setSearchStatus('Could not load the events. Check your connection and try again.');
        }
      }
      return;
    }

    const letterCount = (value.match(/\p{L}/gu) ?? []).length;
    if (!/^[\p{L}\p{M} .’'-]+$/u.test(value) || letterCount < 2) {
      setSearchStatus('Enter a name with at least two letters.');
      return;
    }

    const record = matchRecord(value, personRecords);
    if (record) {
      setSearchResult({ type: 'curated', record });
      setSearchStatus(`Showing the atlas record for ${record.title}.`);
      setChatRecordKey(record.key);
      return;
    }

    setSearchStatus(`Searching for ${value}…`);
    try {
      const searchName = personAliases.get(value.toLowerCase()) ?? value;
      const data = await requestWikipedia({
        action: 'query',
        generator: 'search',
        gsrsearch: searchName,
        gsrnamespace: '0',
        gsrlimit: '3',
        prop: 'extracts',
        exintro: '1',
        explaintext: '1',
        exsentences: '3',
        exlimit: '3'
      });
      if (requestId !== searchSequence.current) return;
      const pages = data?.query?.pages ?? [];
      pages.sort((first, second) => first.index - second.index);
      if (!pages.length) {
        setSearchStatus('No matching articles. Try the full name.');
        return;
      }
      setSearchResult({ type: 'people', name: value, pages });
      setSearchStatus(`Articles matching “${value}”`);
    } catch {
      if (requestId === searchSequence.current) {
        setSearchStatus('Could not load the articles. Check your connection and try again.');
      }
    }
  }

  async function handleAsk(event) {
    // Stop the browser's normal form navigation so React can handle the submission.
    event.preventDefault();
    const question = chatText.trim();

    // Reject invalid or duplicate submissions before changing the transcript.
    if (question.length < 2 || question.length > 1600 || chatBusy) {
      setChatStatus('Enter a question of 2–1600 characters.');
      return;
    }

    // Prepare the message and attach only the recent successful conversation as context.
    const userMessage = { role: 'user', content: question };
    const history = chatHistory.slice(-12);

    // Show the submitted question immediately and put the form into its loading state.
    setChatTranscript(previous => [...previous, userMessage].slice(-MAX_TRANSCRIPT_MESSAGES));
    setChatText('');
    setChatStatus('Asking the historian…');
    setChatBusy(true);

    try {
      // Send the question and context to our server; the browser never contacts Groq directly.
      const response = await fetch('/api/ask', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question,
          history,
          recordKey: chatRecordKey || undefined
        })
      });

      // Read the JSON response when possible so server/provider error messages can be shown.
      const data = await response.json().catch(() => null);
      if (!response.ok) {
        throw new Error(data?.error || `AI request failed (HTTP ${response.status}).`);
      }

      // Check the response contract before trusting its answer in the UI.
      if (data?.provider !== 'groq' || typeof data.answer !== 'string' || !data.answer.trim()) {
        throw new Error('The AI provider returned an invalid reply.');
      }

      // Display the answer and retain this exchange for the next follow-up request.
      const assistantMessage = { role: 'assistant', content: data.answer };
      setChatTranscript(previous => [...previous, assistantMessage].slice(-MAX_TRANSCRIPT_MESSAGES));
      setChatHistory(previous => [...previous, userMessage, assistantMessage].slice(-12));
      setChatStatus('');
    } catch (error) {
      // Show failures in both the conversation and status area without hiding their cause.
      const message = error instanceof Error ? error.message : 'The AI request failed.';
      setChatTranscript(previous => [
        ...previous,
        { role: 'assistant', content: `I couldn’t get a reply: ${message}`, error: true }
      ].slice(-MAX_TRANSCRIPT_MESSAGES));
      setChatStatus(`Could not get a reply: ${message}`);
    } finally {
      // Always re-enable the form whether the request succeeded or failed.
      setChatBusy(false);
    }
  }

  // A new conversation clears its displayed messages, provider context, and draft.
  function clearChat() {
    setChatTranscript([]);
    setChatHistory([]);
    setChatStatus('');
    setChatText('');
    setChatRecordKey('');
  }

  // Prefill a question with the selected atlas record so the user can ask about it.
  function askAboutRecord(record) {
    setChatRecordKey(record.key);
    navigate('ai');
    setChatText(`Tell me more about ${record.title}.`);
  }

  const selectedRelic = relics[selectedRelicIndex];

  return (
    <>
      <header>
        <div className="bar">
          <a className="brand" href="#home" onClick={() => navigate('home')}>
            <span className="seal" aria-hidden="true">✥</span> Shezhire
          </a>
          <nav aria-label="Main navigation">
            <a href="#home" aria-current={page === 'home' ? 'page' : undefined} onClick={() => navigate('home')}>Workshop</a>
            <a href="#timeline" aria-current={page === 'timeline' ? 'page' : undefined} onClick={() => navigate('timeline')}>Timeline</a>
            <a href="#people" aria-current={page === 'people' ? 'page' : undefined} onClick={() => navigate('people')}>People</a>
          </nav>
          <a className="aiLink" href="#ai" onClick={() => navigate('ai')}>
            <span aria-hidden="true">✧</span> Ask AI
          </a>
        </div>
      </header>

      <main id="main">
        {storageWarning && <p className="storageNotice" role="status">{storageWarning}</p>}
        {page === 'home' && (
          <div>
            <section className="workshop" aria-labelledby="workshopTitle">
              <div className="mast">
                <div className="mastline" aria-hidden="true"><i /><span>✦</span><i /></div>
                <h1 id="workshopTitle">The Time Workshop</h1>
                <p>Pick a relic from the shelf and travel through world history.</p>
              </div>
              <div className="book">
                <section className="cabinet" aria-labelledby="cabinetTitle">
                  <div className="sign cabinetTitle"><span aria-hidden="true">✦</span><h2 id="cabinetTitle">Relic cabinet</h2><span aria-hidden="true">✦</span></div>
                  <div className="shelves">
                    {[relics.slice(0, 3), relics.slice(3)].map((shelf, shelfIndex) => (
                      <div className="shelf" key={shelfIndex}>
                        {shelf.map((relic, offset) => {
                          const index = shelfIndex * 3 + offset;
                          return (
                            <button
                              className="jar"
                              type="button"
                              key={relic.name}
                              aria-pressed={selectedRelicIndex === index}
                              onClick={() => chooseRelic(index)}
                            >
                              <img src={relic.image} alt="" />
                              <span>{relic.name}</span>
                            </button>
                          );
                        })}
                      </div>
                    ))}
                  </div>
                  <div className="shelfFoot"><span aria-hidden="true">✥</span> World history collection <span aria-hidden="true">✥</span></div>
                </section>
                <section className="machine" aria-labelledby="machineTitle">
                  <div className="sign machineTitle"><span aria-hidden="true">●</span><h2 id="machineTitle">Time machine</h2><span aria-hidden="true">●</span></div>
                  <div className="controls">
                    <div className="screen">
                      <div className="screenCaption"><span className="lamp" /> SELECTED RELIC</div>
                      <strong id="selectedKey" aria-live="polite">{selectedRelic?.year || '—'}</strong>
                      <span id="selectedName">{selectedRelic?.name || 'Choose a relic'}</span>
                    </div>
                    <div className="slots" aria-label="Relic slots">
                      {relics.map((relic, index) => (
                        <button className="slot" type="button" key={relic.name} aria-label={`Select ${relic.name}`} aria-pressed={selectedRelicIndex === index} onClick={() => chooseRelic(index)}>
                          <img src={relic.image} alt="" />
                          <span>{String(index + 1).padStart(2, '0')}</span>
                        </button>
                      ))}
                    </div>
                    <button className="launch" type="button" disabled={!selectedRelic} onClick={advanceJourney}>
                      <span aria-hidden="true">▶</span> {journeyFact && factIndex === 0 ? 'Start again' : journeyFact ? 'Next fact' : 'Start your journey'}
                    </button>
                    {journeyFact && (
                      <article className="journeyResult" aria-live="polite">
                        <strong className="journey-year">{journeyFact.relic.year} · Fact {journeyFact.index + 1} of {journeyFact.relic.facts.length}</strong>
                        <h3>{journeyFact.relic.title}</h3>
                        <p>{journeyFact.fact}</p>
                      </article>
                    )}
                  </div>
                </section>
              </div>
            </section>

            <section className="searchBox" aria-labelledby="searchTitle">
              <div><p className="eyebrow">SEARCH THE ATLAS</p><h2 id="searchTitle">Explore history</h2></div>
              <div className="searchArea">
                <div className="tabs" role="group" aria-label="Search mode">
                  <button type="button" aria-pressed={searchMode === 'year'} onClick={() => changeSearchMode('year')}>By year</button>
                  <button type="button" aria-pressed={searchMode === 'person'} onClick={() => changeSearchMode('person')}>By person</button>
                </div>
                <form onSubmit={handleSearch} noValidate>
                  <label htmlFor="query">{searchMode === 'year' ? 'Enter a year' : 'Enter a historical figure'}</label>
                  <div className="field">
                    <input
                      id="query"
                      value={query}
                      onChange={event => setQuery(event.target.value)}
                      autoComplete="off"
                      inputMode={searchMode === 'year' ? 'numeric' : 'text'}
                      maxLength={searchMode === 'year' ? 4 : 80}
                      placeholder={searchMode === 'year' ? 'For example, 1789' : 'For example, Marie Curie'}
                      aria-describedby="searchStatus"
                      aria-invalid={Boolean(searchStatus.startsWith('Enter a'))}
                    />
                    <button className="solid" type="submit">Search</button>
                  </div>
                  <p id="searchStatus" role="status">{searchStatus}</p>
                </form>
                <div className="examples" aria-label="Example searches">
                  {sampleQueries[searchMode].map(example => (
                    <button type="button" key={example} onClick={() => { setQuery(example); setSearchStatus(''); }}>
                      {example}
                    </button>
                  ))}
                </div>
              </div>
            </section>
            <section id="results" aria-live="polite" aria-label="Search results">
              <SearchResult result={searchResult} onAsk={askAboutRecord} />
            </section>

            <section className="featured">
              <div className="sectionHead">
                <div><p className="eyebrow"><i /> FROM THE ATLAS</p><h2>Turning points</h2></div>
                <a href="#timeline" onClick={() => navigate('timeline')}>All years</a>
              </div>
              <div className="cards">
                {featuredRecords.map(record => <RecordCard key={record.key} record={record} onOpen={openRecord} />)}
              </div>
            </section>
          </div>
        )}

        {page === 'timeline' && (
          <section className="page" aria-labelledby="collectionTitle">
            <p className="eyebrow"><i /> WORLD HISTORY ATLAS</p>
            <h1 id="collectionTitle">Timeline</h1>
            <p className="intro">Explore turning points across regions and eras. Select an entry to read its sources.</p>
            <div className="cards">{yearRecords.map(record => <RecordCard key={record.key} record={record} onOpen={openRecord} />)}</div>
          </section>
        )}

        {page === 'people' && (
          <section className="page" aria-labelledby="collectionTitle">
            <p className="eyebrow"><i /> WORLD HISTORY ATLAS</p>
            <h1 id="collectionTitle">People</h1>
            <p className="intro">Meet historians, writers, organisers, scientists and leaders from around the world.</p>
            <div className="cards peopleCards">
              {personRecords.map(record => (
                <button className="card personCard" type="button" key={record.key} onClick={() => openRecord(record)}>
                  <small>{record.era}</small><strong>{record.title}</strong><span>{record.meaning}</span>
                </button>
              ))}
            </div>
          </section>
        )}

        {page === 'ai' && (
          <section className="page aiPage" aria-labelledby="aiTitle">
            <p className="eyebrow"><i /> WORLD HISTORY</p>
            <h1 id="aiTitle">Ask the <em>historian</em></h1>
            <p className="intro">Ask about a person, event or idea in any language. Follow up to explore the same conversation.</p>
            {/* Announce new chat messages to assistive technology and render answers as plain text. */}
            <div className="chatLog" role="log" aria-live="polite" aria-relevant="additions">
              {chatTranscript.map((message, index) => (
                <article className={`chatPair ${message.role}${message.error ? ' chatError' : ''}`} key={`${index}-${message.role}`}>
                  <strong>{message.role === 'user' ? 'You' : 'Historian'}</strong>
                  <p>{message.content}</p>
                </article>
              ))}
            </div>
            <div className="pills" aria-label="Example questions">
              {['Why was the Silk Road important?', 'How did Marie Curie change science?', 'What happened in 1961?'].map(example => (
                <button type="button" key={example} onClick={() => setChatText(example)}>{example}</button>
              ))}
            </div>
            {/* Submitting this form runs handleAsk rather than navigating or exposing a provider key. */}
            <form className="aiForm" onSubmit={handleAsk} noValidate>
              <label htmlFor="question">Your question</label>
              <textarea
                id="question"
                value={chatText}
                onChange={event => setChatText(event.target.value)}
                maxLength={1600}
                minLength={2}
                rows={3}
                placeholder="How did Shokan Walikhanov die?"
                aria-describedby="aiStatus"
              />
              <div className="formFoot">
                {/* Clear is disabled while a request is running so in-flight chat state stays intact. */}
                <button id="clearChat" type="button" onClick={clearChat} disabled={chatBusy}>New chat</button>
                {/* Disable duplicate/empty submissions and communicate the loading state in the label. */}
                <button className="solid" type="submit" disabled={chatBusy || chatText.trim().length < 2}>
                  {chatBusy ? 'Thinking…' : 'Send question'}
                </button>
              </div>
              <p id="aiStatus" role="status">{chatStatus}</p>
              <p className="providerNote">Replies are generated by the server-configured AI provider. Questions and recent chat history are sent to that provider and saved in this browser.</p>
            </form>
          </section>
        )}
      </main>

      <footer>
        <div><a className="brand" href="#home" onClick={() => navigate('home')}>✥ Shezhire</a><span>Interactive world history atlas</span></div>
      </footer>
    </>
  );
}

export default App;
