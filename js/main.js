// Lab 7: Campus Cafe page (index.html). Test after each step.
// If you use an AI tool, describe how you used it in a comment here.
// AI use: Used ChatGPT to troubleshoot errors, understand concepts, and get guidance on correcting my JavaScript.
// PART B: CHANGE THE PAGE
// - Set the h1 (#pageTitle) text to a title of your choice.
document.querySelector("#pageTitle").textContent = "Campus Cafe";

// - Hide note button (#noteBtn): toggle the class d-none on #note,
const noteBtn = document.querySelector("#noteBtn");
const note = document.querySelector("#note");
noteBtn.addEventListener("click", function () {
  note.classList.toggle("d-none");

  if (note.classList.contains("d-none")) {
    noteBtn.textContent = "Show note";
    noteBtn.setAttribute("aria-expanded", "false");
  } else {
    noteBtn.textContent = "Hide note";
    noteBtn.setAttribute("aria-expanded", "true");
  }
});

//   change the button text between "Hide note" and "Show note",
//   and update aria-expanded.
// - Dark mode button (#themeBtn): switch data-bs-theme on <html>
//   between "light" and "dark", change its text, and update aria-pressed.
const themeBtn = document.querySelector("#themeBtn");

themeBtn.addEventListener("click", function () {
  const html = document.querySelector("html");

  if (html.getAttribute("data-bs-theme") === "light") {
    html.setAttribute("data-bs-theme", "dark");
    themeBtn.textContent = "Light mode";
    themeBtn.setAttribute("aria-pressed", "true");
  } else {
    html.setAttribute("data-bs-theme", "light");
    themeBtn.textContent = "Dark mode";
    themeBtn.setAttribute("aria-pressed", "false");
  }
});

// PART C: CARDS FROM THE ARRAY
// - priceLabel(price): "Free" if 0, "Under $5" if less than 5, else "$" + price.
let savedItems = [];
function priceLabel(price) {
  if (price === 0) {
    return "Free";
  } else if (price < 5) {
    return "Under $5";
  } else {
    return "$" + price;
  }
}
// - cardHTML(item): returns the HTML for one card
//   (col-12 md:col-6 lg:col-4, card h-100, card-body).
//   It shows title, category, priceLabel(price) and a Save button with
//   class "save-btn", a data-id, and aria-pressed="false".
function cardHTML(item) {
  return `
    <div class="col-12 col-md-6 col-lg-4">
      <div class="card h-100">
        <div class="card-body">
          <h5 class="card-title">${item.title}</h5>
          <p>${item.category}</p>
          <p>${priceLabel(item.price)}</p>
          <button type="button" class="save-btn"
            data-id="${item.id}" aria-pressed="false">
            Save
          </button>
        </div>
      </div>
    </div>
  `;
}
// - Draw the cards into #tourList with map and join.
function drawCards(shown) {
  document.querySelector("#tourList").innerHTML =
    shown.map(function (item) {
      return cardHTML(item);
    }).join("");
    
const buttons = document.querySelectorAll(".save-btn");

buttons.forEach(function (button) {
    const id = Number(button.dataset.id);

    if (savedItems.includes(id)) {
      button.textContent = "Saved";
      button.classList.add("is-saved");
      button.setAttribute("aria-pressed", "true");
    }
  });

  document.querySelector("#savedCount").textContent = savedItems.length;
}


// - Save buttons toggle is-saved, the text Save / Saved and aria-pressed.
document.querySelector("#tourList").addEventListener("click", function (event) {
  const button = event.target.closest(".save-btn");

  if (button) {
    const id = Number(button.dataset.id);

    if (savedItems.includes(id)) {
      savedItems.splice(savedItems.indexOf(id), 1);
      button.textContent = "Save";
      button.classList.remove("is-saved");
      button.setAttribute("aria-pressed", "false");
    } else {
      savedItems.push(id);
      button.textContent = "Saved";
      button.classList.add("is-saved");
      button.setAttribute("aria-pressed", "true");
    }

    document.querySelector("#savedCount").textContent = savedItems.length;
  }
});
//   #savedCount always shows how many items are saved.

// PART D: FILTER AND SEARCH
// - Two state variables: activeCategory and query.
let activeCategory = "All";
let query = "";
// - One update() function: filter the items, draw them, update #count.
function update() {
  const shown = items.filter(function (item) {
    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory;

    const matchesSearch =
      item.title.toLowerCase().includes(query.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  drawCards(shown);

  if (shown.length === 0) {
    document.querySelector("#count").textContent = "No items found.";
  } else {
    document.querySelector("#count").textContent =
      `Showing ${shown.length} of ${items.length} items`;
  }
}
// - Category buttons (.filter-btn) set activeCategory, move is-active and aria-pressed.
const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    activeCategory = button.dataset.category;

    filterButtons.forEach(function (btn) {
      btn.classList.remove("is-active");
      btn.setAttribute("aria-pressed", "false");
    });

    button.classList.add("is-active");
    button.setAttribute("aria-pressed", "true");

    update();
  });
});

// - #searchBox (input event) sets query. Ignore capital letters.
const searchBox = document.querySelector("#searchBox");

searchBox.addEventListener("input", function () {
  query = searchBox.value;
  update();
});
// - #count shows "Showing 3 of 8 items". If nothing matches, show a message.
update();