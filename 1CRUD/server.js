const express = require("express");
const app = express();
app.use(express.json()); // parse JSON bodies

// In-memory "database"
let students = [
  { id: 1, name: "Alice", age: 20 },
  { id: 2, name: "Bob", age: 22 }
];

// ------------------ GET ALL ------------------
app.get("/students", (req, res) => {
  res.json(students);
});

// ------------------ GET ONE ------------------
app.get("/students/:id", (req, res) => {
  const student = students.find(s => s.id == req.params.id);
  if (!student) return res.status(404).json({ message: "Student not found" });
  res.json(student);
});

// ------------------ CREATE ------------------
app.post("/students", (req, res) => {
  const newStudent = {
    id: Date.now(),        // simple ID generator
    name: req.body.name,
    age: req.body.age
  };
  students.push(newStudent);
  res.status(201).json(newStudent);
});

// ------------------ UPDATE (PATCH) ------------------
app.patch("/students/:id", (req, res) => {
  const student = students.find(s => s.id == req.params.id);
  if (!student) return res.status(404).json({ message: "Student not found" });

  if (req.body.name !== undefined) student.name = req.body.name;
  if (req.body.age !== undefined) student.age = req.body.age;

  res.json(student);
});

// ------------------ DELETE ------------------
app.delete("/students/:id", (req, res) => {
  students = students.filter(s => s.id != req.params.id);
  res.json({ message: "Deleted successfully" });
});

// ------------------ START SERVER ------------------
app.listen(3000, () => console.log("Server running on http://localhost:3000"));
