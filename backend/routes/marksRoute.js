const express = require('express');
const router = express.Router();
const MarksController = require('../controllers/marksController');

// console.log(studentController.getAllStudents)
// Get all students
router.get('/list', MarksController.getAllStudentsMarks);

// Get student by ID
router.get('/:id', MarksController.getMarksByStudentId);

// Create new student
router.post('/create', MarksController.createStudentMarks);

// Update student by ID
router.put('/:id', MarksController.updateStudentMakrs);

// Delete student by ID
router.delete('/:id', MarksController.deleteMarksInfo);

module.exports = router;
