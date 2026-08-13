import path from "path";

import Task from "../models/task.js";
import DB from "../models/db.js";
export default class TaskController {
    static homeController(req, res) {
        res.sendFile(path.join(import.meta.dirname, "../views/home.html"));
    }
    static getTasks(req, res) {
        let page = 1,
            limit = 4,
            finished = undefined,
            search = "";
        try {
            let tasks = Task.getAllTasks(true);
            if (req.query.search) {
                search = req.query.search;
            }
            if (req.query.finished === "true" || req.query.finished === "false") {
                finished = req.query.finished === "true" ? true : false;
            }
            if (req.query.page) {
                page = Number(req.query.page);
                if (page <= 0 || !Number.isInteger(page)) {
                    return res.status(400).json({
                        success: false,
                        body: null,
                        message: "Invalid request",
                    });
                }
            }
            if (req.query.limit) {
                limit = Number(req.query.limit);
                if (limit <= 0 || !Number.isInteger(limit)) {
                    return res.status(400).json({
                        success: false,
                        body: null,
                        message: "Invalid request",
                    });
                }
            }
            tasks = tasks.filter((item) => item.title.includes(search));
            if (finished !== undefined) {
                tasks = tasks.filter((item) => item.completed === finished);
            }
            const totalTasks = tasks.length;

            let start = (page - 1) * limit;
            tasks = tasks.slice(start, start + limit);
            res.json({
                success: true,
                body: tasks,
                message: "All tasks fetched",
                totalTasks,
            });
        } catch (e) {
            res.status(500).json({
                success: false,
                body: null,
                message: "There is an internal error",
            });
        }
    }
    static getTaskById(req, res) {
        const id = req.taskId;
        try {
            const task = Task.getTaskById(id);
            if (task) {
                res.status(200).json({
                    success: true,
                    body: task,
                    message: "The task fetched successfully",
                });
            } else {
                res.status(404).json({
                    success: false,
                    body: null,
                    message: "Task not found",
                });
            }
        } catch (e) {
            res.status(500).json({
                success: false,
                body: null,
                message: "There is an internal error",
            });
        }
    }
    static addTask(req, res) {
        if (req.body.title) {
            const title = req.body.title;
            const completed = req.body.completed ? true : false;
            if (title.length < 3) {
                return res.status(400).json({
                    success: false,
                    body: null,
                    message: "Title must have at least 3 characters",
                });
            } else if (Task.getTaskByTitle(title)) {
                return res.status(409).json({
                    success: false,
                    body: null,
                    message: "A task already exists with title",
                });
            }
            try {
                const task = new Task(title, completed);
                task.save();
                return res.status(201).json({
                    success: true,
                    body: task,
                    message: "Task created successfully",
                });
            } catch (e) {
                console.log(e.message);
                return res.status(500).json({
                    success: false,
                    body: null,
                    message: "There is an internal error",
                });
            }
        } else {
            return res.status(400).json({
                success: false,
                body: null,
                message: "Invalid request",
            });
        }
    }
    static patchTask(req, res) {
        const id = req.taskId;

        if (!req.body.title && req.body.completed === undefined) {
            return res.status(400).json({
                success: false,
                body: null,
                message: "Invalid request",
            });
        }
        try {
            let task = Task.getTaskById(id);

            if (task) {
                try {
                    if (req.body.title) {
                        const title = req.body.title;
                        if (title.length < 3) {
                            return res.status(400).json({
                                success: false,
                                body: null,
                                message: "Title must contain at least 3 characters",
                            });
                        }

                        const task2 = Task.getTaskByTitle(title);
                        if (task2 && task2.id !== id) {
                            return res.status(409).json({
                                success: false,
                                body: null,
                                message: "There is already a task with this title",
                            });
                        }

                        task.title = title;
                    }

                    if (typeof req.body.completed === "boolean") {
                        task.completed = req.body.completed;
                    }
                    task.save();
                    return res.status(200).json({
                        success: true,
                        body: task,
                        message: "Task updated successfully",
                    });
                } catch (e) {
                    console.log(e.message);
                    return res.status(500).json({
                        success: false,
                        body: null,
                        message: "There is an internal server error",
                    });
                }
            } else {
                return res.status(404).json({
                    success: false,
                    body: null,
                    message: "Task not found",
                });
            }
        } catch (e) {
            return res.status(500).json({
                success: false,
                body: null,
                message: "There is an internal server error",
            });
        }
    }
    static updateTask(req, res) {
        const id = req.taskId;
        if (req.body.title && req.body.completed !== undefined) {
            const { completed } = req.body;
            const title = req.body.title.trim();
            if (title.length < 3) {
                return res.status(400).json({
                    success: false,
                    body: null,
                    message: "Title must contain at least 3 characters",
                });
            }
            let task = Task.getTaskByTitle(title);
            if (task && task.id !== id) {
                return res.status(409).json({
                    success: false,
                    body: null,
                    message: "Already there is a task with this title",
                });
            }
            if (typeof completed !== "boolean") {
                return res.status(400).json({
                    success: false,
                    body: null,
                    message: "Completed must be a boolean",
                });
            }
            try {
                task = Task.getTaskById(id);
                if (task) {
                    task.title = title;
                    task.completed = completed;
                    task.save();
                    return res.status(200).json({
                        success: true,
                        body: task,
                        message: "Task updated successfully",
                    });
                } else {
                    return res.status(404).json({
                        success: false,
                        body: null,
                        message: "Task not found",
                    });
                }
            } catch (e) {
                return res.status(500).json({
                    success: false,
                    body: null,
                    message: "There is an internal error",
                });
            }
        } else {
            return res.status(400).json({
                success: false,
                body: null,
                message: "Both title and completed are necessary",
            });
        }
    }
    static deleteTask(req, res) {
        const id = req.taskId;
        const task = Task.getTaskById(id);
        if (!task) {
            return res.status(404).json({
                success: false,
                body: null,
                message: "Task not found",
            });
        }
        if (task) {
            try {
                DB.deleteTask(id);
                return res.status(200).json({
                    success: true,
                    body: task,
                    message: "Task deleted successfully",
                });
            } catch (e) {
                return res.status(500).json({
                    success: false,
                    body: null,
                    message: "There is an internal error",
                });
            }
        }
    }
}
