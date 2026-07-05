import express from "express";
import Task from "./task.js";
const router = express.Router();
router.get("/", (req, res) => {
    const tasks = Task.getAllTasks();
    res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
	<meta charset="UTF-8">
	<meta name="viewport" content="width=device-width, initial-scale=1.0">
	<link rel="stylesheet" href="css/bootstrap.css">
	<link rel="stylesheet" href="css/style.css">
	<title>Task Manager App</title>
</head>
<body>
	<div class="container mt-5">
		<h1 class="text-center mb-4">Task Manager App</h1>
		<form action="/add-task" method="post" id="myForm">
		<div  class="new-task card p-3 mb-4">
		<div class="input-group mb-3">
			<input type="text" class="form-control" name="title" placeholder="Enter a new title">
			<button type="submit" class="btn btn-primary" >Add new task</button>
		</div>
			<label class="form-check-label" for="taskcompleted"><input class="form-check-input"  id="taskcompleted" type="checkbox" name="completed" value="false">The task is completed</label>
		</div>
		</form>
		<div class="tasks">
			<ul class="list-group" >
				${tasks.map((item) => {
                    return `<li class="list-group-item d-flex justify-content-between align-items-center" data-id="${item.id}">
				<label>${item.title}</label><div class=" buttons d-flex align-items-center gap-2">  <span class="badge text-bg-warning">${item.completed ? "completed" : "in progress"}</span> <button  class="toggle-btn">Toggle</button>  <button class="edit-btn" >Edit</button>  <button  class="delete-btn">Delete</button></div>
			</li>`;
                })}
			
			</ul>
		</div>
	
	</div>
	<script src="js/axios.js"></script>
	<script src="js/scripts.js"></script>
</body>
</html>`);
});
export default router;
