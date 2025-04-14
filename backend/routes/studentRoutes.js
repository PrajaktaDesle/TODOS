const express = require('express');
const router = express.Router();
const studentController = require('../controllers/studentController');

// console.log(studentController.getAllStudents)
// Get all students
router.get('/list', studentController.getAllStudents);

// Get student by ID
// router.get('/:id', studentController.getStudentById);

// Create new student
router.post('/', studentController.createStudent);

// retrive single student information with there id
router.get('/:id', studentController.getStudentdetailsWithMarks);

// Update student by ID
router.put('/:id', studentController.updateStudent);

// Delete student by ID
router.delete('/:id', studentController.deleteStudent);

module.exports = router;
