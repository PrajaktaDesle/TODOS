const studentMarksModel = require('../models/marksModel');
const studentModel = require('../models/studentModel');
// Get all students
const getAllStudentsMarks = async (req, res) => {
  try {
    const students = await studentMarksModel.getAllStudentsMarks();
    res.status(200).json(students);
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve students' });
  }
};

// Get a student by ID
const getMarksByStudentId = async (req, res) => {
  const { id } = req.params;
  try {
    const student = await studentMarksModel.getMarksByStudentId(id);
    if (student) {
      res.status(200).json(student);
    } else {
      res.status(404).json({ message: 'Student not found' });
    }
  } catch (err) {
    res.status(500).json({ error: 'Failed to retrieve student' });
  }
};

// Create a new student
const createStudentMarks = async (req, res) => {
    const marksdata = req.body;
    const id = marksdata.student_id;
    // console.log('controller:', marksdata);
    try {
        const getStudentId = await studentModel.getStudentById(id);
        if (getStudentId) {
            const newStudentMarksId = await studentMarksModel.createStudentMarks(marksdata);   
            res.status(201).json({ id: newStudentMarksId, message: "Marks details successfully created" });
        } else {
            res.status(404).json({ message: "Student not found" });
        }
    } catch (err) {
        console.error('Error creating student marks:', err);
        res.status(500).json({ error: 'Failed to create marks details', err: err.message });
    }
};


// Update student details
const updateStudentMakrs = async (req, res) => {
  const { id } = req.params.id;
  const updateMarks = req.body;
  try {
    const affectedRows = await studentMarksModel.updateStudentMakrs(id, updateMarks);
    if (affectedRows > 0) {
      res.status(200).json({ message: 'Student updated successfully' });
    } else {
      res.status(404).json({ message: 'Student not found' });
    }
  } catch (err) {
    res.status(500).json({ error: 'Failed to update student' });
  }
};

// Delete a student
const deleteMarksInfo = async (req, res) => {
  const { id } = req.params;
  try {
    const affectedRows = await studentMarksModel.deleteMarksInfo(id);
    if (affectedRows > 0) {
      res.status(200).json({ message: 'Student deleted successfully' });
    } else {
      res.status(404).json({ message: 'Student not found' });
    }
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete student' });
  }
};

module.exports = {
    getAllStudentsMarks,
  getMarksByStudentId,
  createStudentMarks,
  updateStudentMakrs,
  deleteMarksInfo
};
