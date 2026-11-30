/*
  Student Names: [Full names]
  Student IDs: [Student IDs]
  Course: PED 379 — Web Programming
  Section: [Section number]
  Assignment: Midterm 2 Project
*/

const relics = [
  { name: "National flag", image: "relic-1.png" },
  { name: "Poet’s quill", image: "relic-2.png" },
  { name: "Traveller’s compass", image: "relic-3.png" },
  { name: "Space rocket", image: "relic-4.png" },
  { name: "Tenge coins", image: "relic-5.png" },
  { name: "Printed book", image: "relic-6.png" }
];

const topShelf = document.getElementById("top-shelf");
const bottomShelf = document.getElementById("bottom-shelf");
const screenLabel = document.getElementById("selected-relic");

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
  });

  if (index < 3) {
    topShelf.append(button);
  } else {
    bottomShelf.append(button);
  }
});