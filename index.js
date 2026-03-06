// index.js
import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import studentRoutes from "./routes/student.routes.js";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();

// Vercel serverless: connect DB once per cold start
await connectDB();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.urlencoded({ extended: true }));
app.use(express.json()); // optional, good for API requests

// Set EJS views
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Routes
app.use("/students", studentRoutes);

// Redirect root to /students
app.get("/", (req, res) => {
  res.redirect("/students");
});

// Optional error handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send("Something broke!");
});

// ✅ LOCAL TESTING ONLY: 
// Vercel ignores this in serverless, but keeps local dev working
if (process.env.NODE_ENV !== "production") {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

// EXPORT for Vercel serverless deployment
export default app;