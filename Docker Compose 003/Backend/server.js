import express from "express";
import morgan from "morgan";
import cors from "cors";

const app = express();
app.use(express.static("public"));

app.use(morgan("dev"));

app.get("/api/health", (req, res) => {
  res.status(200).json({ message: "Server is healthy" });
});

app.get("/api/hello", (req, res) => {
  res.status(200).json({ message: "Hello from the backend!" });
});

app.get("/api/users", (req, res) => {
  const users = [
    { id: 1, name: "Kshitiz Rawat" },
    { id: 2, name: "Jane Smith" },
    { id: 3, name: "Alice Johnson" },
    { id: 4, name: "Bob Brown" },
  ];
  res.status(200).json(users);
});

app.get("*name", (req, res) => {
  res.sendFile("public/index.html", { root: __dirname });
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
