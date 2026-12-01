/*
  Student Names: [Full names]
  Student IDs: [Student IDs]
  Course: PED 379 — Web Programming
  Section: [Section number]
  Assignment: Midterm 2 Project
*/

// WORKSHOP: each relic opens a short historical journey.
const relics = [
  {
    name: "National flag",
    image: "relic-1.png",
    year: "1992",
    title: "Kazakhstan adopts its national flag",
    facts: [
      "On 4 June 1992, Kazakhstan adopted its blue flag with a golden sun and a soaring eagle.",
      "The golden sun appears above the eagle in the centre of the flag.",
      "A vertical band near the flagpole features a traditional Kazakh ornament."
    ]
  },
  {
    name: "Poet’s quill",
    image: "relic-2.png",
    year: "1845–1904",
    title: "Abai Qunanbaiuly",
    facts: [
      "Through his poems and Book of Words, Abai asked readers to think about education, work and character.",
      "Abai translated works by Pushkin and Lermontov into Kazakh.",
      "Abai was also a composer. One of his best-known songs is Közimniñ qarasy."
    ]
  },
  {
    name: "Traveller’s compass",
    image: "relic-3.png",
    year: "1325",
    title: "Ibn Battuta begins his travels",
    facts: [
      "Ibn Battuta left Tangier for a pilgrimage to Mecca. That journey became the beginning of decades of travel across Africa and Asia.",
      "Ibn Battuta reached India and worked as a judge in Delhi.",
      "After returning to Morocco, he told the story of his travels to Ibn Juzayy, who wrote down the account known as the Rihla."
    ]
  },
  {
    name: "Space rocket",
    image: "relic-4.png",
    year: "1961",
    title: "The first human in orbit",
    facts: [
      "On 12 April 1961, Yuri Gagarin launched from Baikonur aboard Vostok 1 and completed one orbit of Earth.",
      "Gagarin’s entire Vostok 1 flight lasted about 108 minutes.",
      "Before landing, Gagarin ejected from the capsule and descended by parachute."
    ]
  },
  {
    name: "Tenge coins",
    image: "relic-5.png",
    year: "1993",
    title: "Kazakhstan introduces the tenge",
    facts: [
      "On 15 November 1993, Kazakhstan introduced the tenge as its national currency.",
      "One tenge is divided into 100 tiyn.",
      "Kazakhstan’s first tenge banknotes featured historical figures, including the poet Abai."
    ]
  },
  {
    name: "Printed book",
    image: "relic-6.png",
    year: "Around 1455",
    title: "The Gutenberg Bible",
    facts: [
      "In Mainz, Johannes Gutenberg’s workshop produced a Bible using movable metal type. The technique helped printers make many copies of the same text.",
      "It is also called the 42-line Bible because most pages have 42 lines in each column.",
      "Some copies were decorated by hand after printing, so individual copies could look different."
    ]
  }
];

const topShelf = document.getElementById("top-shelf");
const bottomShelf = document.getElementById("bottom-shelf");
const screenLabel = document.getElementById("selected-relic");
const startButton = document.getElementById("start-journey");
const journeyResult = document.getElementById("journey-result");

let selectedRelic = null;
let factIndex = 0;

relics.forEach((relic, index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "relic-button";
  button.setAttribute("aria-pressed", "false");

  const image = document.createElement("img");
  image.src = "assets/images/" + relic.image;
  image.alt = "";

  const label = document.createElement("span");
  label.textContent = relic.name;

  button.append(image, label);

  button.addEventListener("click", () => {
    const previous = document.querySelector(
      '.relic-button[aria-pressed="true"]'
    );

    if (previous) {
      previous.setAttribute("aria-pressed", "false");
    }

    button.setAttribute("aria-pressed", "true");
    selectedRelic = relic;
    factIndex = 0;

    screenLabel.textContent = relic.name;
    startButton.textContent = "▶ Start your journey";
    startButton.disabled = false;
    journeyResult.replaceChildren();
  });

  if (index < 3) {
    topShelf.append(button);
  } else {
    bottomShelf.append(button);
  }
});

startButton.addEventListener("click", () => {
  if (!selectedRelic) return;

  const facts = selectedRelic.facts;

  const year = document.createElement("strong");
  year.className = "journey-year";
  year.textContent =
    `${selectedRelic.year} · Fact ${factIndex + 1} of ${facts.length}`;

  const title = document.createElement("h3");
  title.textContent = selectedRelic.title;

  const story = document.createElement("p");
  story.textContent = facts[factIndex];

  journeyResult.replaceChildren(year, title, story);

  factIndex = (factIndex + 1) % facts.length;
  startButton.textContent = factIndex === 0 ? "↺ Start again" : "Next fact ▶";
});

// WIKIPEDIA: both search forms use the same request function.
async function requestWikipedia(parameters) {
  const params = new URLSearchParams({
    format: "json",
    formatversion: "2",
    origin: "*",
    ...parameters
  });

  const response = await fetch(
    "https://en.wikipedia.org/w/api.php?" + params
  );

  if (!response.ok) {
    throw new Error("Wikipedia request failed");
  }

  const data = await response.json();

  if (data.error) {
    if (data.error.code === "missingtitle") return null;
    throw new Error(data.error.info);
  }

  return data;
}

function createSourceLink(title) {
  const link = document.createElement("a");
  link.href = "https://en.wikipedia.org/wiki/" + encodeURIComponent(title);
  link.textContent = "Read on Wikipedia";
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  return link;
}

// TIMELINE: find a year's Events section and read its first five entries.
const yearForm = document.getElementById("year-form");
const yearInput = document.getElementById("year-input");
const yearStatus = document.getElementById("year-status");
const yearResult = document.getElementById("year-result");

let latestYearSearch = 0;

async function getYearEvents(year) {
  const article = await requestWikipedia({
    action: "parse",
    page: year,
    prop: "sections",
    redirects: "1"
  });

  const sections = article?.parse?.sections ?? [];
  const eventsSection = sections.find(
    section => section.line.trim().toLowerCase() === "events"
  );

  if (!eventsSection) return [];

  const data = await requestWikipedia({
    action: "parse",
    page: article.parse.title,
    section: eventsSection.index,
    prop: "text"
  });

  const html = data?.parse?.text;
  if (!html) return [];

  const page = new DOMParser().parseFromString(html, "text/html");

  page.querySelectorAll("sup.reference, .navbox, .reflist, table")
    .forEach(element => element.remove());

  return Array.from(page.querySelectorAll("li"))
    .filter(item => !item.querySelector("ul, ol"))
    .map(item => item.textContent.trim())
    .filter(text => text.length > 20)
    .slice(0, 5);
}

yearForm.addEventListener("submit", async event => {
  event.preventDefault();

  const searchId = ++latestYearSearch;
  const year = yearInput.value.trim();
  const currentYear = new Date().getFullYear();

  yearResult.replaceChildren();

  if (!/^[1-9]\d{0,3}$/.test(year) || Number(year) > currentYear) {
    yearInput.setAttribute("aria-invalid", "true");
    yearStatus.textContent = `Enter a year from 1 to ${currentYear}.`;
    yearInput.focus();
    return;
  }

  yearInput.setAttribute("aria-invalid", "false");
  yearStatus.textContent = `Looking up events from ${year}…`;

  try {
    const events = await getYearEvents(year);

    // Ignore an older response if the user has already searched again.
    if (searchId !== latestYearSearch) return;

    if (events.length === 0) {
      yearStatus.textContent =
        `No events list was found for ${year}. Try another year.`;
      return;
    }

    const heading = document.createElement("h3");
    heading.textContent = `Events of ${year}`;

    const list = document.createElement("ul");

    for (const text of events) {
      const item = document.createElement("li");
      item.textContent = text;
      list.append(item);
    }

    yearResult.append(heading, list, createSourceLink(year));
    yearStatus.textContent = `Showing ${events.length} events.`;
  } catch {
    if (searchId !== latestYearSearch) return;

    yearStatus.textContent =
      "Could not load the events. Check your connection and try again.";
  }
});

// PEOPLE: map common Kazakh spellings to English search terms.
const personForm = document.getElementById("person-form");
const personInput = document.getElementById("person-input");
const personStatus = document.getElementById("person-status");
const personResults = document.getElementById("person-results");

let latestPersonSearch = 0;

const personAliases = new Map([
  ["шоқан", "Shoqan Walikhanov"],
  ["шокан", "Shoqan Walikhanov"],
  ["шоқан уәлиханов", "Shoqan Walikhanov"],
  ["шокан уәлиханов", "Shoqan Walikhanov"],
  ["шокан уалиханов", "Shoqan Walikhanov"],
  ["абай", "Abai Qunanbaiuly"],
  ["абай құнанбайұлы", "Abai Qunanbaiuly"]
]);

personForm.addEventListener("submit", async event => {
  event.preventDefault();

  const searchId = ++latestPersonSearch;
  const name = personInput.value.trim().replace(/\s+/g, " ");

  personResults.replaceChildren();

  const letterCount = (name.match(/\p{L}/gu) ?? []).length;
  const validName = /^[\p{L}\p{M} .’'-]+$/u.test(name);

  if (!validName || letterCount < 2) {
    personInput.setAttribute("aria-invalid", "true");
    personStatus.textContent = "Enter a name with at least two letters.";
    personInput.focus();
    return;
  }

  personInput.setAttribute("aria-invalid", "false");
  personStatus.textContent = `Searching for ${name}…`;

  try {
    const searchName = personAliases.get(name.toLowerCase()) ?? name;

    const data = await requestWikipedia({
      action: "query",
      generator: "search",
      gsrsearch: searchName,
      gsrnamespace: "0",
      gsrlimit: "3",
      prop: "extracts",
      exintro: "1",
      explaintext: "1",
      exsentences: "3",
      exlimit: "3"
    });

    if (searchId !== latestPersonSearch) return;

    const pages = data?.query?.pages ?? [];
    pages.sort((a, b) => a.index - b.index);

    if (pages.length === 0) {
      personStatus.textContent = "No matching articles. Try the full name.";
      return;
    }

    for (const page of pages) {
      const card = document.createElement("article");
      card.className = "person-card";

      const title = document.createElement("h3");
      title.textContent = page.title;

      const summary = document.createElement("p");
      summary.textContent =
        page.extract?.trim() || "Open the article to read more.";

      card.append(title, summary, createSourceLink(page.title));
      personResults.append(card);
    }

    personStatus.textContent = `Articles matching “${name}”`;
  } catch {
    if (searchId !== latestPersonSearch) return;

    personStatus.textContent =
      "Could not load the articles. Check your connection and try again.";
  }
});