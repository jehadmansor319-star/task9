const input = document.querySelector("#todoInput");
const addBtn = document.querySelector("#addBtn");
const list = document.querySelector("#list");
const empty = document.querySelector("#empty");
const remainingCount = document.querySelector("#remainingCount");
const clearCompletedBtn = document.querySelector("#clearCompleted");
const filterButtons = document.querySelectorAll(".filter");

let currentFilter = "all";

// تحديث العدّاد ورسالة لا توجد مهام
function updatePage() {
  const tasks = list.querySelectorAll("li");
  const activeTasks = list.querySelectorAll("li:not(.completed)");

  remainingCount.textContent = activeTasks.length;
  empty.style.display = tasks.length === 0 ? "block" : "none";

  tasks.forEach(function (task) {
    const isCompleted = task.classList.contains("completed");

    if (currentFilter === "all") task.style.display = "flex";
    else if (currentFilter === "active")
      task.style.display = isCompleted ? "none" : "flex";
    else if (currentFilter === "completed")
      task.style.display = isCompleted ? "flex" : "none";
  });

  console.log("المهام المتبقية:", activeTasks.length);
}

// إضافة مهمة
function addTask() {
  const text = input.value.trim();
  if (!text) return;

  const li = document.createElement("li");
  li.innerHTML = `
    <input type="checkbox">
    <span>${text}</span>
    <button class="delete-btn">حذف</button>
  `;

  list.appendChild(li);
  input.value = "";
  input.focus();
  updatePage();
}

addBtn.addEventListener("click", addTask);

// الإضافة بزر Enter
input.addEventListener("keydown", function (event) {
  if (event.key === "Enter") addTask();
});

// حذف مهمة أو تعليمها كمكتملة
list.addEventListener("click", function (event) {
  if (event.target.classList.contains("delete-btn")) {
    event.target.closest("li").remove();
    updatePage();
  }

  if (event.target.type === "checkbox") {
    event.target.closest("li").classList.toggle("completed");
    updatePage();
  }
});

// الفلاتر: الكل / النشطة / المكتملة
filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    filterButtons.forEach(function (btn) {
      btn.classList.remove("active");
    });

    button.classList.add("active");
    currentFilter = button.dataset.filter;
    updatePage();
  });
});

// حذف المكتملة
clearCompletedBtn.addEventListener("click", function () {
  list.querySelectorAll("li.completed").forEach(function (task) {
    task.remove();
  });
  updatePage();
});

updatePage();
