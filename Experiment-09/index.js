
const express = require('express');

const app = express();

app.use(express.json());

let students = [];
let id = 1;

// POST - Add a new student
app.post('/students', (req, res) => {
    const student = {
        id: id++,
        name: req.body.name,
        rollNo: req.body.rollNo,
        branch: req.body.branch,
        year: req.body.year
    };

    students.push(student);

    res.status(201).json({
        message: "Student added successfully",
        student: student
    });
});

// GET - Retrieve all students
app.get('/students', (req, res) => {
    res.status(200).json(students);
});

// PUT - Update student by ID
app.put('/students/:id', (req, res) => {
    const studentId = parseInt(req.params.id);

    const student = students.find(s => s.id === studentId);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    student.name = req.body.name || student.name;
    student.rollNo = req.body.rollNo || student.rollNo;
    student.branch = req.body.branch || student.branch;
    student.year = req.body.year || student.year;

    res.status(200).json({
        message: "Student updated successfully",
        student: student
    });
});

// DELETE - Delete student by ID
app.delete('/students/:id', (req, res) => {
    const studentId = parseInt(req.params.id);

    const index = students.findIndex(s => s.id === studentId);

    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    students.splice(index, 1);

    res.status(200).json({
        message: "Student deleted successfully"
    });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
