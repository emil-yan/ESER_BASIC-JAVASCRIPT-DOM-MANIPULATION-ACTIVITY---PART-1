/**
 * script.js — Part 1: Bucket List Banner
 *
 * DOM Manipulation features:
 *  1. addItem()    — reads the input field and appends a new <li> to the list
 *  2. changeFont() — toggles the font family of all list items
 *  3. toggleBold() — toggles bold styling on all list items
 */

// ── Initial list items ────────────────────────────────────────────────────────
const initialItems = [
  "Visit Japan during cherry blossom season",
  "Hike the mountains of Batanes",
  "Learn to play classical guitar",
  "See the Northern Lights in Iceland",
  "Try surfing in Siargao",
];

// Track current font state (false = sans-serif / true = serif)
let isSerif = false;

// Track bold state
let isBold = false;

// ── On page load: populate the list ──────────────────────────────────────────
window.addEventListener("DOMContentLoaded", () => {
  const list = document.getElementById("itemList");
  list.classList.add("font-a"); // start with font-a class

  initialItems.forEach((text) => {
    appendListItem(text);
  });
});

/**
 * appendListItem
 * Creates a new <li> element and adds it to the list.
 * @param {string} text - The text content of the new item
 */
function appendListItem(text) {
  const list = document.getElementById("itemList");
  const li = document.createElement("li");
  li.textContent = text;
  list.appendChild(li);
}

/**
 * addItem
 * Reads the value from the input field and adds it as a new list item.
 * Clears the input after adding.
 */
function addItem() {
  const input = document.getElementById("newItemInput");
  const value = input.value.trim();

  // Do nothing if the input is empty
  if (!value) return;

  appendListItem(value);
  input.value = ""; // clear the field
  input.focus();    // keep focus on input for quick re-entry
}

// Allow pressing Enter in the input to add item
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("newItemInput").addEventListener("keydown", (e) => {
    if (e.key === "Enter") addItem();
  });
});

/**
 * changeFont
 * Toggles the list's CSS class between font-a (sans) and font-b (serif).
 * This changes the font-family of all list items via CSS.
 */
function changeFont() {
  const list = document.getElementById("itemList");
  isSerif = !isSerif;

  if (isSerif) {
    list.classList.remove("font-a");
    list.classList.add("font-b");
  } else {
    list.classList.remove("font-b");
    list.classList.add("font-a");
  }
}

/**
 * toggleBold
 * Adds or removes the "is-bold" CSS class on the list,
 * which sets font-weight: 700 on all <li> items via CSS.
 */
function toggleBold() {
  const list = document.getElementById("itemList");
  isBold = !isBold;
  list.classList.toggle("is-bold", isBold);
}
