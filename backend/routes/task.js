import express from "express";

import TaskController from "../controllers/task.js";
import idCheck from "../middlewares/id-check.js";

const router = express.Router();
router.get("/tasks", TaskController.getTasks);
router.get("/tasks/:id", idCheck, TaskController.getTaskById);
router.post("/tasks", TaskController.addTask);
router.patch("/tasks/:id", idCheck, TaskController.patchTask);
router.put("/tasks/:id", idCheck, TaskController.updateTask);
router.delete("/tasks/:id", idCheck, TaskController.deleteTask);

export default router;
