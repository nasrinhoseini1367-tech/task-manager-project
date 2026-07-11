const list = document.querySelector(".list-group");
list.addEventListener("click", async (event) => {
    const target = event.target;
    const id = Number(target.closest("li").dataset.id);
    if (target.classList.contains("toggle-btn")) {
        try {
            const response = await axios.post("/toggle-task", { id });
            if (response.data === true) {
                const spanText = target.closest("li").querySelector("span");
                if (spanText.textContent === "completed") {
                    spanText.textContent = "In progress";
                } else {
                    spanText.textContent = "completed";
                }
            } else {
                alert(response.data);
            }
        } catch (e) {
            alert(e.response.data);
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
                        const response = await axios.post("/edit-task", { id, title: text });
                        if (response.data === true) {
                            label.textContent = text;
                            input.replaceWith(label);
                            saved = true;
                        } else {
                            alert(response.data);
                        }
                    } catch (e) {
                        alert(e.response.data);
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
                const response = await axios.post("/delete-task", { id });
                if (response.data === true) {
                    target.closest("li").remove();
                    if (!document.querySelectorAll("li").length) {
                        const ul = document.querySelector("ul");
                        ul.outerHTML = '<h2 class="text-center">There is not any text</h2>';
                    }
                } else {
                    alert("Something went wrong");
                }
            } catch (e) {
                alert(e.response.data);
            }
        }
    }
});
