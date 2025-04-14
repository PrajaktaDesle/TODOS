const studentModel = require("../models/studentModel");

// Get all students
const getAllStudents = async (req, res) => {
  try {
    const students = await studentModel.getAllStudents();
    res.status(200).json(students);
  } catch (err) {
    res.status(500).json({ error: "Failed to retrieve students" });
  }
};

// Get a student by ID
const getStudentById = async (req, res) => {
  const { id } = req.params;
  try {
    const student = await studentModel.getStudentById(id);
    if (student) {
      res.status(200).json(student);
    } else {
      res.status(404).json({ message: "Student not found" });
    }
  } catch (err) {
    res.status(500).json({ error: "Failed to retrieve student" });
  }
};

// Create a new student
const createStudent = async (req, res) => {
  console.log("controller functon", req.body);
  const studentData = req.body;
  console.log("controller", studentData);
  try {
    const newStudentId = await studentModel.createStudent(studentData);
    // console.log('qurty result in a controller------->',newStudentId )
    res.status(201).json({ id: newStudentId, message: "success" });
  } catch (err) {
    res
      .status(500)
      .json({ error: "Failed to create student", err: err.message });
  }
};

// Update student details
const updateStudent = async (req, res) => {
  const { id } = req.params;
  const { name, email, age } = req.body;
  console.log("controller to edit student info", req.body);
  try {
    const affectedRows = await studentModel.updateStudent(id, {
      name,
      email,
      age,
    });
    if (affectedRows > 0) {
      res.status(200).json({ message: "Student updated successfully" });
    } else {
      res.status(404).json({ message: "Student not found" });
    }
  } catch (err) {
    res.status(500).json({ error: "Failed to update student" });
  }
};

// Delete a student
const deleteStudent = async (req, res) => {
  const { id } = req.params;
  try {
    const affectedRows = await studentModel.deleteStudent(id);
    if (affectedRows > 0) {
      res.status(200).json({ message: "Student deleted successfully" });
    } else {
      res.status(404).json({ message: "Student not found" });
    }
  } catch (err) {
    res.status(500).json({ error: "Failed to delete student" });
  }
};
// retrive single student information with there id
const getStudentdetailsWithMarks = async (req, res) => {
  const { id } = req.params;
  console.log("controller--------->", id);
  try {
    const student = await studentModel.getStudentdetailsWithMarks(id);
    if (student) {
      res.status(200).json(student);
    } else {
      res.status(404).json({ message: "Student not found" });
    }
  } catch (err) {
    res.status(500).json({ error: "Failed to retrieve student" });
  }
};
module.exports = {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
  getStudentdetailsWithMarks,
};
