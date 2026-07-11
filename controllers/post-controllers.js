import Task from "../models/task.js";
import DB from "../models/db.js";
export default class PostController {
    static addTask(req, res) {
        if (req.body.title) {
            const title = req.body.title;
            const completed = req.body.completed ? true : false;
            try {
                const task = new Task(title, completed);
                task.save();
                res.redirect("/");
            } catch (e) {
                res.send(e.message);
            }
        } else {
            res.status(400).send("Invalid request");
        }
    }
    static toggleTask(req, res) {
        if (req.body.id !== undefined) {
            const id = Number(req.body.id);

            const task = Task.getTaskById(id);
            if (task) {
                task.completed = !task.completed;
                try {
                    task.save();
                    res.json(true);
                } catch (e) {
                    res.status(400).json(`${e.message}`);
                }
            } else {
                res.status(404).json("Task not found");
            }
        } else {
            res.status(400).json("Task id is required");
        }
    }
    static editTask(req, res) {
        if (req.body.id && req.body.title) {
            const id = Number(req.body.id);
            const task = Task.getTaskById(id);
            if (task) {
                try {
                    task.title = req.body.title;
                    task.save();
                    res.json(true);
                } catch (e) {
                    res.status(400).json(e.message);
                }
            } else {
                res.status(404).json("Task Not found");
            }
        } else {
            res.status(400).json("Both title and id are required");
        }
    }
    static deleteTask(req, res) {
        if (req.body.id !== undefined) {
            const id = Number(req.body.id);
            if (Number.isInteger(id) && id > 0) {
                const task = Task.getTaskById(id);
                if (task) {
                    try {
                        DB.deleteTask(id);
                        res.json(true);
                    } catch (e) {
                        res.status(500).json("Something went wrong");
                        console.error(e);
                    }
                } else {
                    res.status(404).json("Task not found");
                }
            } else {
                res.status(400).json("id must be a positive integer number ");
            }
        } else {
            res.status(400).json("Id is required");
        }
    }
}
