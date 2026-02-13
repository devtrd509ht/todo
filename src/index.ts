import express, { Request, Response } from "express";
    
import errorHandler from "./middlewares/error.middleware";

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

// Routes
app.get("/", (_: Request, res: Response) => {
  res.json({ message: "Welcome to Kickpress!" });
});

// Error Handler
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
