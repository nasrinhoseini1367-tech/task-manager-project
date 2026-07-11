import path from "path";

import "dotenv/config";
import express from "express";

import getRoutes from "./routes/get-routes.js";
import postRoutes from "./routes/post-routes.js";
const app = express();
app.set("view engine", "ejs");
app.set("views", path.join(import.meta.dirname, "views"));
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(express.static(path.join(import.meta.dirname, "public")));
app.use(getRoutes);
app.use(postRoutes);
app.listen(3000);
