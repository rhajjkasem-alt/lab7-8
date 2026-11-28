// PART A: warm-up page (practice.html). Write your five tasks below the helper.

const results = document.querySelector("#results");

// Helper (provided): writes one line into the page.
function show(text) {
  const li = document.createElement("li");
  li.textContent = text;
  results.appendChild(li);
}

show("Warm-up page is working");

// Task 1: Variables
const name = "Ray";
const city = "Mississauga";
let visits = 0;

visits = visits + 1;

show(`${name} lives in ${city}. Visit number: ${visits}`);

// Task 2: Function and if (ticketLabel)
function ticketLabel(age) {
  if (age < 12) {
    return "Child";
  } else if (age < 65) {
    return "Adult";
  } else {
    return "Senior";
  }
}

show(`Age 8: ${ticketLabel(8)}`);
show(`Age 30: ${ticketLabel(30)}`);
show(`Age 70: ${ticketLabel(70)}`);

// Task 3: Array of places
const places = ["Toronto", "Mississauga", "Ottawa", "Montreal", "Vancouver"];

show(`Number of places: ${places.length}`);
show(`Last place: ${places[places.length - 1]}`);

for (const place of places) {
  show(place);
}


// Task 4: Array of objects
const products = [
  { title: "Latte", price: 4 },
  { title: "Muffin", price: 3 },
  { title: "Sandwich", price: 8 },
  { title: "Coffee", price: 2 }
];

for (const product of products) {
  show(`${product.title}: $${product.price}`);
}

// Task 5: Function with a loop (totalPrice)
function totalPrice(items) {
  let total = 0;

  for (const item of items) {
    total = total + item.price;
  }

  return total;
}

show(`Total price: $${totalPrice(products)}`);