document.addEventListener("DOMContentLoaded", () => {
    const taskInput = document.getElementById("taskInput");
    const addBtn = document.getElementById("addBtn");
    const deleteBtn = document.getElementById("deleteBtn");
    const clearBtn = document.getElementById("clearBtn");
    const taskList = document.getElementById("taskList");
    const taskDropdown = document.getElementById("taskDropdown");
    const messageBox = document.getElementById("messageBox");

    let myTasks = [];
    // Add Task
    addBtn.addEventListener("click", () => {
        const taskText = taskInput.value.trim();

        if (taskText === "") {
            showMessage("Please enter a task.", "text-danger");
            return;
        }

        // Create list item
        const li = document.createElement("li");
        li.className = "list-group-item d-flex justify-content-between align-items-center";
        li.textContent = taskText;

        // Click to mark complete
        li.addEventListener("click", () => {
            li.classList.toggle("list-group-item-success");
        });

        taskList.appendChild(li);

        // Add to dropdown
        const option = document.createElement("option");
        option.value = taskText;
        option.textContent = taskText;
        taskDropdown.appendChild(option);

        taskInput.value = "";
        showMessage("Task added!", "text-success");
    });

    // Delete Selected Task
    deleteBtn.addEventListener("click", () => {
        const selectedTask = taskDropdown.value;

        if (!selectedTask) {
            showMessage("Please select a task to delete.", "text-danger");
            return;
        }

        // Remove from list
        const items = taskList.querySelectorAll("li");
        items.forEach(li => {
            if (li.textContent === selectedTask) {
                li.remove();
            }
        });

        // Remove from dropdown
        const options = taskDropdown.querySelectorAll("option");
        options.forEach(option => {
            if (option.value === selectedTask) {
                option.remove();
            }
        });

        showMessage("Task deleted.", "text-warning");
    });

    // Clear All Tasks
    clearBtn.addEventListener("click", () => {
        taskList.innerHTML = "";
        taskDropdown.innerHTML = '<option value="">Select a task to delete...</option>';
        showMessage("All tasks cleared.", "text-danger");
    });

    // Message helper
    function showMessage(message, className) {
        messageBox.textContent = message;
        messageBox.className = "text-center fw-semibold " + className;

        setTimeout(() => {
            messageBox.textContent = "";
        }, 2000);
    }
});