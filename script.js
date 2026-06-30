const taskInput = document.querySelector("#taskInput");
const category = document.querySelector("#category");
const addTask = document.querySelector("#addTask");
const taskContainer = document.querySelector("#taskContainer");
const totalTasks = document.querySelector("#totalTasks");
const completedTasks = document.querySelector("#completedTasks");
const pendingTasks = document.querySelector("#pendingTasks");
const searchinp = document.querySelector("#searchInput");
const grandparent = document.querySelector(".grandparent");
const parent = document.querySelector(".parent");
const child = document.querySelector(".child");

// Add Task
addTask.addEventListener("click", () => {
  const taskTitle = taskInput.value.trim();

  if (!taskTitle) {
    alert("Please enter task");
    return;
  }

  const taskCategory = category.value;

  const taskCard = document.createElement("div");

  taskCard.className = "task-card";

  taskCard.dataset.id = Date.now();
  taskCard.dataset.status = "pending";
  taskCard.dataset.category = taskCategory;

  taskCard.innerHTML = `
    <div class="task-info">
      <h3>${taskTitle}</h3>
      <span class="category">${taskCategory}</span>
    </div>

    <div class="actions">
      <button class="complete-btn">Complete</button>
      <button class="edit-btn">Edit</button>
      <button class="delete-btn">Delete</button>
    </div>
  `;

  taskContainer.append(taskCard);

  taskInput.value = "";

  updateCount();
});

// Event Delegation
taskContainer.addEventListener("click", (e) => {
  const taskCard = e.target.closest(".task-card");

  if (!taskCard) return;

  // Delete
  if (e.target.classList.contains("delete-btn")) {
    taskCard.remove();
    updateCount();
    return;
  }

  // Complete
  if (e.target.classList.contains("complete-btn")) {
    taskCard.classList.toggle("completed");

    taskCard.dataset.status = taskCard.classList.contains("completed")
      ? "completed"
      : "pending";

    updateCount();
    return;
  }

  // Edit
  if (e.target.classList.contains("edit-btn")) {
    const heading = taskCard.querySelector("h3");

    const newTask = prompt("Edit Task", heading.textContent);

    if (newTask && newTask.trim()) {
      heading.textContent = newTask.trim();
    }
  }
});

// Counter Update
function updateCount() {
  const tasks = document.querySelectorAll(".task-card");
  const completed = document.querySelectorAll(".completed");

  totalTasks.textContent = tasks.length;
  completedTasks.textContent = completed.length;
  pendingTasks.textContent = tasks.length - completed.length;
}

updateCount();

searchinp.addEventListener("input", () => {
  const searchvalue = searchinp.value.toLowerCase();

  const tasks = document.querySelectorAll(".task-card");

  tasks.forEach((task) => {
    const title = task.querySelector("h3").textContent.toLowerCase();

    if (title.includes(searchvalue)) {
      task.style.display = "flex";
    } else {
      task.style.display = "none";
    }
  });
});

const themeBtn = document.querySelector("#themeBtn");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    document.body.dataset.theme = "dark";

    themeBtn.style.color = "White";
  } else {
    document.body.dataset.theme = "light";

    themeBtn.style.color = "black";
  }
});

//bubling
grandparent.addEventListener("click",() => {
    console.log("Grandparent bubling");
  },
);

parent.addEventListener("click",() => {
    console.log("Parent bubling");
  },
);

child.addEventListener("click",() => {
    console.log("Child bubling");
  },
);

//Capturing


grandparent.addEventListener("click",() => {
    console.log("Grandparent Capture");
  },
  true,
);

parent.addEventListener("click",() => {
    console.log("Parent Capture");
  },
  true,
);

child.addEventListener("click",() => {
    console.log("Child Capture");
  },
  true,
);
