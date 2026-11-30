/*
  Student Names: [Full names]
  Student IDs: [Student IDs]
  Course: PED 379 — Web Programming
  Section: [Section number]
  Assignment: Midterm 2 Project
*/

const relics = [
  {
    name: "National flag",
    image: "relic-1.png",
    year: "1992",
    title: "Kazakhstan adopts its national flag",
    story: "On 4 June 1992, Kazakhstan adopted its blue flag with a golden sun and a soaring eagle."
  },
  {
    name: "Poet’s quill",
    image: "relic-2.png",
    year: "1845–1904",
    title: "Abai Qunanbaiuly",
    story: "Through his poems and Book of Words, Abai asked readers to think about education, work and character."
  },
  {
    name: "Traveller’s compass",
    image: "relic-3.png",
    year: "1325",
    title: "Ibn Battuta begins his travels",
    story: "Ibn Battuta left Tangier for a pilgrimage to Mecca. That journey became the beginning of decades of travel across Africa and Asia."
  },
  {
    name: "Space rocket",
    image: "relic-4.png",
    year: "1961",
    title: "The first human in orbit",
    story: "On 12 April 1961, Yuri Gagarin launched from Baikonur aboard Vostok 1 and completed one orbit of Earth."
  },
  {
    name: "Tenge coins",
    image: "relic-5.png",
    year: "1993",
    title: "Kazakhstan introduces the tenge",
    story: "On 15 November 1993, Kazakhstan introduced the tenge as its national currency."
  },
  {
    name: "Printed book",
    image: "relic-6.png",
    year: "Around 1455",
    title: "The Gutenberg Bible",
    story: "In Mainz, Johannes Gutenberg’s workshop produced a Bible using movable metal type. The technique helped printers make many copies of the same text."
  }
];

const topShelf = document.getElementById("top-shelf");
const bottomShelf = document.getElementById("bottom-shelf");
const screenLabel = document.getElementById("selected-relic");
const startButton = document.getElementById("start-journey");
const journeyResult = document.getElementById("journey-result");

let selectedRelic = null;
let factIndex = 0;

const extraFacts = {
  "National flag": [
    "The golden sun appears above the eagle in the centre of the flag.",
    "A vertical band near the flagpole features a traditional Kazakh ornament."
  ],
  "Poet’s quill": [
    "Abai translated works by Pushkin and Lermontov into Kazakh.",
    "Abai was also a composer. One of his best-known songs is Közimniñ qarasy."
  ],
  "Traveller’s compass": [
    "Ibn Battuta reached India and worked as a judge in Delhi.",
    "After returning to Morocco, he told the story of his travels to Ibn Juzayy, who wrote down the account known as the Rihla."
  ],
  "Space rocket": [
    "Gagarin’s entire Vostok 1 flight lasted about 108 minutes.",
    "Before landing, Gagarin ejected from the capsule and descended by parachute."
  ],
  "Tenge coins": [
    "One tenge is divided into 100 tiyn.",
    "Kazakhstan’s first tenge banknotes featured historical figures, including the poet Abai."
  ],
  "Printed book": [
    "The Gutenberg Bible is also called the 42-line Bible because most of its pages have 42 lines in each column.",
    "After the pages were printed, some copies were decorated by hand, so individual copies could look different."
  ]
};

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
    const previous = document.querySelector('.relic-button[aria-pressed="true"]');

    if (previous) {
      previous.setAttribute("aria-pressed", "false");
    }

    button.setAttribute("aria-pressed", "true");
    screenLabel.textContent = relic.name;
    selectedRelic = relic;
    factIndex = 0;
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

  const facts = [
    selectedRelic.story,
    ...(extraFacts[selectedRelic.name] || [])
  ];

  const year = document.createElement("strong");
  year.className = "journey-year";
  year.textContent = `${selectedRelic.year} · Fact ${factIndex + 1} of ${facts.length}`;

  const title = document.createElement("h3");
  title.textContent = selectedRelic.title;

  const story = document.createElement("p");
  story.textContent = facts[factIndex];

  journeyResult.replaceChildren(year, title, story);

  factIndex = (factIndex + 1) % facts.length;
  startButton.textContent = factIndex === 0 ? "↺ Start again" : "Next fact ▶";
});