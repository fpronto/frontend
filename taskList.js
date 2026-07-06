const addTaskButton = document.getElementById("btn-add-task");
const inputField = document.getElementById("task-input");

addTaskButton.addEventListener("click", function () {
  const taskInput = document.getElementById("task-input");

  const taskText = taskInput.value.trim();

  if (taskText !== "") {
    const taskList = document.getElementById("task-list");
    const listItem = document.createElement("li");
    listItem.classList.add("group-list-item");

    const text = document.createElement("span");
    text.textContent = taskText;

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Apagar";
    deleteBtn.classList.add("btn", "btn-danger");
    deleteBtn.type = "button"; // Set the button type to "button" to prevent form submission
    deleteBtn.addEventListener("click", function () {
      taskList.removeChild(listItem);
    });

    const taskDoneBtn = document.createElement("button");
    taskDoneBtn.textContent = "Concluído";
    taskDoneBtn.classList.add("btn", "btn-success");
    taskDoneBtn.type = "button"; // Set the button type to "button" to prevent form submission
    taskDoneBtn.addEventListener("click", function () {
      if (!text.classList.contains("task-done")) {
        text.classList.add("task-done");
      }
      taskDoneBtn.disabled = true; // Disable the button after marking the task as done
    });

    listItem.appendChild(deleteBtn);
    listItem.appendChild(taskDoneBtn);
    listItem.appendChild(text);

    taskList.appendChild(listItem);

    // Clear the input field after adding the task
    taskInput.value = "";
  }
});

inputField.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    addTaskButton.click();
  }
});
