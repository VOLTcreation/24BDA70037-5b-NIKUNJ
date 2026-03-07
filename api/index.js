import express from "express";
import dotenv from "dotenv";
import connectDB from "../config/db.js";
import studentRoutes from "../routes/student.routes.js";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();

await connectDB();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "../views")); // ✅ FIXED

app.use("/students", studentRoutes);

app.get("/", (req, res) => {
  res.redirect("/students");
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send("Something broke!");
});

if (process.env.NODE_ENV !== "production") {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

export default app;