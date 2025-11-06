/* eslint-disable arrow-parens */
// utils

function capitalize(word) {
  const firstLetter = word[0].toUpperCase();
  const restOfWord = word.substring(1);

  return firstLetter + restOfWord;
}

// Optional - Adding strikethrough
// add eventListener to the li
// add a strike class to the css
// Use the classlist to add to the li
function strikeThrough(ele) {
  ele.addEventListener("click", () => {
    ele.classList.toggle("strike");
  });
}

function addToWishList(name, price, list) {
  const li = document.createElement("li");
  li.innerText = `${name} - $${price}`;

  strikeThrough(li);
  list.insertAdjacentElement("beforeend", li);
}

// Step 2

// select the name
// select the price
// select the form
// select the ordered list

const nameInput = document.querySelector("#name");
const priceInput = document.querySelector("#price");
const form = document.getElementById("gift-form");
const list = document.getElementById("wish-list");

// Add an event listener to the form
form.addEventListener("submit", (event) => {
  // preventDefault
  event.preventDefault();

  // get the value from the inputs
  const name = nameInput.value;
  const price = priceInput.value;

  addToWishList(name, price, list);

  // reset the form
  form.reset();
});

// Fetch and API Step 3.1

// select the select
const select = document.getElementById("category");

// get the url
const url = "https://fakestoreapi.com/products/categories";

// using fetch, make a GET request to the API
// parse the JSON form the response -> Array fo strings
fetch(url)
  .then((res) => res.json())
  .then((categories) => {
    // Iterate over each category
    categories.forEach((category) => {
      // (optional) Capitalize the category for the TEXT
      // on each iteration we make a <option></option>
      const option = document.createElement("option");
      option.value = category;
      option.innerText = capitalize(category);

      // put the option into the select
      select.appendChild(option);
    });
  });

// Getting the ideas Steps 3.2 & 3.3

// select the search form & the ideas list
const searchForm = document.getElementById("search-form");
const ideasList = document.getElementById("ideas-list");

// Add an event listener (submit);
searchForm.addEventListener("submit", (e) => {
  // preventDefault
  e.preventDefault();

  ideasList.innerHTML = "";

  // Get the value of the select
  const selectedCategory = select.value;

  // construct the url with the selected category
  // Fetch & Parse
  // console log the data
  const urlIdea = `https://fakestoreapi.com/products/category/${selectedCategory}`;
  fetch(urlIdea)
    .then((res) => res.json())
    .then((data) => {
      data.forEach((item) => {
        // make an li with a "Add" button inside it
        const li = document.createElement("li");
        li.innerText = `${item.title} - $${item.price}`;
        li.classList.add("mb-2");

        const button = document.createElement("button");
        button.innerText = "Add";
        button.classList = "btn btn-success ms-3";

        // add an event listener to the button! When do we add it?
        // add the item to the christmas list
        // remove the item from the ideas-list
        button.addEventListener("click", () => {
          addToWishList(item.title, item.price, list);

          li.remove();
        });

        li.appendChild(button);

        // put it into the "ideas-list"
        ideasList.appendChild(li);
      });
    });
});
