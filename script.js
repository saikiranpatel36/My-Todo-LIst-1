const formContainer = document.getElementById("form-container");
const btnContainer = document.getElementById('btn-container');
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
btnContainer.addEventListener("click", function (e) {
    e.preventDefault();
    const inputValue = todoInput.value.trim();
    if (inputValue === "") return;
    const li = document.createElement("li");
    li.textContent = inputValue;
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete Task"
    deleteButton.className = 'delete-btn';
    todoList.appendChild(li);
    li.appendChild(deleteButton);
    todoInput.value = '';
    deleteButton.addEventListener("click", function () {
        todoList.removeChild(li);
    })
})
