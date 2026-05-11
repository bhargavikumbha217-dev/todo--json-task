let arr = [];

// Display tasks
function display() {
    let trs = "";
    for (let i = 0; i < arr.length; i++) {
        trs += `
            <tr>
                <td>${arr[i]}</td>
                <td>
                    <button onclick="deleteTask(${i})" class="btn">Delete</button>
                </td>
                <td>
                    <button onclick="editTask(${i})" class="btn">Edit</button>
                </td>
            </tr>
        `;
    }
    let table = `
        <table class="tab">
            <tr>
                <th>Task</th>
                <th>Delete</th>
                <th>Edit</th>
            </tr>
            ${trs}
        </table>
    `;
    document.getElementById("ref").innerHTML = table;
}

// Delete task
function deleteTask(index) {
    let res = confirm("Do you want to delete?");
    if (!res) return;
    arr.splice(index, 1);
    display();
}

// Add task + Save to JSON Server
async function addTask(e) {
    e.preventDefault();
    let textBox = document.getElementById("textBox");
    let enteredTask = textBox.value.trim();

    if (enteredTask === "") {
        alert("Please enter a task");
        return;
    }

    // Push to local array
    arr.push(enteredTask);
    display();

    // Prepare object for JSON Server
    let obj = { task: enteredTask };

    // Save to JSON Server
    let res = await fetch("http://localhost:3000/todo-task", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(obj)
    });

    let data = await res.json();
    console.log("Saved to JSON Server:", data);

    // Clear textbox
    textBox.value = "";
}

// Edit task
function editTask(i) {
    let enteredTask = prompt("Enter updated task", arr[i]);
    if (enteredTask === null || enteredTask.trim() === "") {
        alert("Please enter a valid task");
        return;
    }
    let res = confirm("Do you want to update?");
    if (!res) return;
    arr[i] = enteredTask.trim();
    display();
}

// Initial call
display();
