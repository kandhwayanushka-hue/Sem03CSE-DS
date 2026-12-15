
const express = require("express");

const app = express();

app.use(express.json());

let students = [];

app.post("/students", (req, res) => {
    const student = {
        id: students.length + 1,
        name: req.body.name,
        branch: req.body.branch,
        semester: req.body.semester,
        cgpa: req.body.cgpa
    };

    students.push(student);

    res.status(201).json({
        message: "Student added successfully",
        student: student
    });
});

app.listen(4000, () => {
    console.log("Server running on port 4000");
});
