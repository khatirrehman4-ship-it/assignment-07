// Select DOM elements
const itemInput = document.getElementById("itemInput");
const addBtn = document.getElementById("addBtn");
const clearBtn = document.getElementById("clearBtn");
const itemList = document.getElementById("itemList");
const itemCounter = document.getElementById("itemCounter");

// Task 6: Helper function to update item counter
function updateCounter() {
  const totalItems = itemList.children.length;
  itemCounter.textContent = `Total Items: ${totalItems}`;
}

// Task 1 & Task 2: Add new item dynamically and prevent empty items
addBtn.addEventListener("click", function () {
  const text = itemInput.value.trim();

  // Task 2: Prevent empty input
  if (text === "") {
    alert("Item cannot be empty");
    return;
  }

  // Task 1: Create <li>, set text, and append to <ul>
  const li = document.createElement("li");
  li.textContent = text;
  itemList.appendChild(li);

  // Clear input field and refocus
  itemInput.value = "";
  itemInput.focus();

  // Task 6: Update counter
  updateCounter();
});

// Task 3: Delete item using Event Delegation on <ul>
// Note: Using a slight delay so a double-click doesn't accidentally delete the item first
let clickTimer = null;

itemList.addEventListener("click", function (event) {
  if (event.target.tagName === "LI") {
    clearTimeout(clickTimer);
    clickTimer = setTimeout(() => {
      event.target.remove();
      updateCounter();
    }, 250);
  }
});

// Task 4: Mark item as completed on double-click using Event Delegation
itemList.addEventListener("dblclick", function (event) {
  if (event.target.tagName === "LI") {
    clearTimeout(clickTimer); // Cancel the single-click delete action
    event.target.classList.toggle("completed");
  }
});

// Task 5: Clear all items
clearBtn.addEventListener("click", function () {
  while (itemList.firstChild) {
    itemList.firstChild.remove();
  }
  updateCounter();
});