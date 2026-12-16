// ----------------------------------------------------------------------------
// FUNCTIONS
// ----------------------------------------------------------------------------

function displayTasks(taskList) {
  const container = document.querySelector(".container");

  // Remove previously rendered task items
  const existingItems = container.querySelectorAll(".item");
  existingItems.forEach((item) => item.remove());

  taskList.forEach((task) => {
    const item = document.createElement("div");
    item.className = "item";
    item.textContent = task.description;
    item.style.backgroundColor = task.priority === "High" ? "red" : "gray";
    container.appendChild(item);
  });
}

function addItem() {
  // 1- Create a new task
  let task = {};

  //  2- Set the description from the text field
  let descriptionInput = document.getElementById("description");
  task.description = descriptionInput.value;

  // 3- Set the priority from select field
  let prioritySelect = document.getElementById("priority");
  task.priority = prioritySelect.value;

  // 4- Add the new object to the array
  tasks.push(task);

  console.log(tasks);
  displayTasks(tasks);
  descriptionInput.value = "";
}

// ----------------------------------------------------------------------------
// MAIN
// ----------------------------------------------------------------------------

let tasks = [];

// run the function addItem when you click on the button
let addButton = document.getElementById("addButton");
addButton.addEventListener("click", addItem);
