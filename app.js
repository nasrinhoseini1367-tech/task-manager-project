import path from "path";

import "dotenv/config";
import express from "express";

import getRoutes from "./get-routes.js";
import postRoutes from "./post-routes.js";
const app = express();
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(express.static(path.join(import.meta.dirname, "public")));
app.use(getRoutes);
app.use(postRoutes);
app.listen(3000);
