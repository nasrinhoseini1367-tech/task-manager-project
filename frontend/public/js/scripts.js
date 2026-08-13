const list = document.querySelector(".list-group");
const message = document.querySelector("h2");
const input = document.getElementById("my-input");
const checkbox = document.getElementById("taskcompleted");
const addButton = document.getElementById("add-button");
const allRadio = document.getElementById("all");
const completedRadio = document.getElementById("completed");
const inprogressRadio = document.getElementById("in-progress");
const nextButton = document.getElementById("next-button");
const prevButton = document.getElementById("prev-button");
const pageLabel = document.getElementById("page-label");
const pagination = document.getElementById("pagination");
let finished = undefined;
const limit = 3;
let currentPage = 1;
let totalTasks;
let totalPages;
axios.defaults.baseURL = "http://localhost:3000/api/v1";
list.addEventListener("click", async (event) => {
    const target = event.target;
    const id = Number(target.closest("li").dataset.id);
    if (target.classList.contains("toggle-btn")) {
        let completed;
        let span = target.closest("li").querySelector("span");
        if (span.textContent === "completed") {
            completed = false;
        } else {
            completed = true;
        }
        try {
            const { data } = await axios.patch(`/tasks/${id}`, { completed });
            if (data.success) {
                span.textContent = completed ? "completed" : "in progress";
            } else {
                alert(data.message);
            }
        } catch (e) {
            alert(e.response.data.message);
        }
    } else if (target.classList.contains("edit-btn")) {
        let saved = false;
        const label = target.closest("li").querySelector("label");

        const input = document.createElement("input");
        const oldText = label.textContent;
        input.value = oldText;
        label.replaceWith(input);
        input.focus();
        input.addEventListener("keydown", async (event) => {
            if (event.key === "Enter") {
                const text = input.value.trim();
                if (text && text.length >= 3) {
                    try {
                        const { data } = await axios.patch(`/tasks/${id}`, { title: text });
                        if (data.success) {
                            label.textContent = text;
                            input.replaceWith(label);
                            saved = true;
                        } else {
                            alert(data.message);
                        }
                    } catch (e) {
                        alert(e.response.data.message);
                    }
                } else {
                    alert("Please enter at least 3 characters");
                }
            }
        });
        input.addEventListener("blur", () => {
            if (saved === false) {
                input.replaceWith(label);
            }
        });
    } else if (target.classList.contains("delete-btn")) {
        if (confirm("Are you sure you want to  delete this task")) {
            try {
                const { data } = await axios.delete(`/tasks/${id}`);
                if (data.success) {
                    if (list.children.length === 1 && currentPage > 1) {
                        currentPage--;
                    }
                    loadTasks();
                } else {
                    alert("Something went wrong");
                }
            } catch (e) {
                alert(e.response.data.message);
            }
        }
    }
});
document.addEventListener("DOMContentLoaded", () => {
    allRadio.checked = true;
    loadTasks();
});
async function loadTasks() {
    try {
        let str = "";
        const { data } = await axios.get(`/tasks?page=${currentPage}&limit=${limit}&finished=${finished}`);

        if (data.success) {
            if (data.body.length) {
                list.classList.remove("d-none");
                message.classList.add("d-none");
                for (let task of data.body) {
                    str += `<li class="list-group-item d-flex justify-content-between align-items-center" data-id="${task.id}" >
				<label>${task.title}</label><div class=" buttons d-flex align-items-center gap-2">  <span class="badge text-bg-warning">${task.completed ? "completed" : "in progress"}</span> <button  class="toggle-btn">Toggle</button>  <button class="edit-btn" >Edit</button>  <button  class="delete-btn">Delete</button></div>
			</li>`;
                }
                list.innerHTML = str;
            } else {
                message.classList.remove("d-none");
                list.classList.add("d-none");
                list.innerHTML = "";
            }
            totalTasks = data.totalTasks;
            if (totalTasks > limit) {
                pagination.classList.remove("d-none");
                nextButton.disabled = prevButton.disabled = false;
                totalPages = Math.ceil(totalTasks / limit);
                if (currentPage === 1) {
                    prevButton.disabled = true;
                } else if (currentPage === totalPages) {
                    nextButton.disabled = true;
                }
                pageLabel.innerText = `page ${currentPage} of ${totalPages}`;
            } else {
                pagination.classList.add("d-none");
                totalPages = 1;
            }
        } else {
            alert("Data is invalid");
        }
    } catch (e) {
        alert(e.response.data.message);
    }
}
nextButton.addEventListener("click", () => {
    currentPage++;
    loadTasks();
});
prevButton.addEventListener("click", () => {
    currentPage--;
    loadTasks();
});
allRadio.addEventListener("change", () => {
    finished = undefined;
    currentPage = 1;
    loadTasks();
});
completedRadio.addEventListener("change", () => {
    finished = true;
    currentPage = 1;
    loadTasks();
});
inprogressRadio.addEventListener("change", () => {
    finished = false;
    currentPage = 1;
    loadTasks();
});
addButton.addEventListener("click", addTask);
input.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        addTask();
    }
});

async function addTask() {
    const title = input.value;
    const completed = checkbox.checked;
    if (title.length >= 3) {
        try {
            const { data } = await axios.post("/tasks", { title, completed });
            id = Number(data.id);
            if (data.success) {
                if (totalTasks === 0) {
                    currentPage = 1;
                } else if (totalTasks % limit) {
                    currentPage = totalPages;
                } else {
                    currentPage = totalPages + 1;
                }
                loadTasks();

                input.value = "";
                checkbox.checked = false;
                input.focus();
            } else {
                alert("somthing went wrong");
            }
        } catch (e) {
            alert(e.response.data.message);
        }
    } else {
        alert("title must has at least 3 characters");
        input.value = "";
        checkbox.checked = false;
        input.focus();
    }
}
