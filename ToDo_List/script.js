//getting data 
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

//getting elements by id
const input = document.getElementById("taskInput");
const btn = document.getElementById("btn");

//function for rendering our data
function renderTasks() {
  const list = document.querySelector(".todo-list");
  list.innerHTML = "";

  tasks.forEach((task, index) => {
    //create list element
    const li = document.createElement("li");

    li.innerHTML = `
      <input type="checkbox" >
      <span>${task}</span>
      <button class="delete-btn" onclick="deleteTask(${index})">🗑</button>
    `;

    list.appendChild(li);
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  //get input element
  
  const task = input.value.trim();

  if (task === "") return;

  tasks.push(task);
  input.value = "";

  renderTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

btn.addEventListener("click", addTask);

// Initial render
renderTasks();











// Select elements
// const input = document.getElementById("taskInput");
// const addBtn = document.getElementById("addBtn");
// const list = document.getElementById("todoList");


// //Add Function
// function AddBtn(){
//   const taskText = input.value.trim();

//   if (taskText === "") return;

//   localStorage.setItem("tasks", );

//   const li = document.createElement("li");

//   //Create elements
//   const checkbox = document.createElement("input");
//   checkbox.type = "checkbox";

//   const span = document.createElement("span");
//   span.textContent = taskText;

//   const deleteBtn = document.createElement("button");
//   deleteBtn.innerHTML = "🗑";
//   deleteBtn.classList.add("delete-btn");

//   // Append to li
//   li.appendChild(checkbox);
//   li.appendChild(span);
//   li.appendChild(deleteBtn);

//   // Add to list
//   list.appendChild(li);

//   // Clear input
//   input.value = "";
// }

// //Delete Function

// //----------------------------------------------------------

// // Add task
// addBtn.addEventListener("click", function () {
//   const taskText = input.value.trim();

//   if (taskText === "") return;

//   // Create elements
//   const li = document.createElement("li");

//   const checkbox = document.createElement("input");
//   checkbox.type = "checkbox";

//   const span = document.createElement("span");
//   span.textContent = taskText;

//   const deleteBtn = document.createElement("button");
//   deleteBtn.innerHTML = "🗑";
//   deleteBtn.classList.add("delete-btn");

//   // Delete functionality
//   deleteBtn.addEventListener("click", function () {
//     li.remove();
//   });

//   // Append to li
//   li.appendChild(checkbox);
//   li.appendChild(span);
//   li.appendChild(deleteBtn);

//   // Add to list
//   list.appendChild(li);

//   // Clear input
//   input.value = "";
// });