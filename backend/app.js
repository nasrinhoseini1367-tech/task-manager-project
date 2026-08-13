import "dotenv/config";
import express from "express";

import taskRoutes from "./routes/task.js";

const app = express();

app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use((req, res, next) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
    res.setHeader("Access-Control-Allow-Headers", "*");
    res.setHeader("Access-Control-Allow-Methods", "*");
    next();
});
app.use("/api/v1", taskRoutes);
app.listen(3000);
