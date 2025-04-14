const pool = require('../config/db');
// Get all students
const getAllStudentsMarks = async () => {
  const [rows] = await pool.execute('SELECT * FROM marks');
  return rows;
};

// Get a student by ID
const getMarksByStudentId = async (id) => {
    console.log('get student id -------->', id)
    const [rows] = await pool.execute('SELECT * FROM marks WHERE student_id = ?', [id]);
    console.log(rows)
  return rows;
};

// Create a new student
const createStudentMarks = async (marksdetails) => {
    const studentMarksData = marksdetails 
    console.log('model------->', studentMarksData)
    console.log('model here ',studentMarksData)
  const [result] = await pool.execute('INSERT INTO marks (student_id,marks, subject) VALUES (?, ?, ?)', [studentMarksData.student_id, studentMarksData.marks, studentMarksData.subject]);
  // console.log('query result in model --------->', result)
  if (result && result.insertId) {
    console.log('Inserted ID:', result.insertId);
    return result.insertId;
  } else {
    console.log('No insertId in the result');
    return null;
  }
  
};

// Update student details
const updateStudentMakrs = async (student_id, student) => {
    console.log('model-------->', student_id)
  const {marks,subject} = student;
  const [result] = await pool.query(
      'UPDATE students SET marks = ?, subject = ?  WHERE student_id = ?',
      [marks, subject, student_id]
  );
  // console.log('result in model--------->', result)
  return result.affectedRows;
};

// Delete a student
const deleteMarksInfo = async (id) => {
  const [result] = await pool.execute('DELETE FROM marks WHERE id = ?', [id]);
  return result.affectedRows;
};

module.exports = {
    getAllStudentsMarks,
    getMarksByStudentId,
    createStudentMarks,
    updateStudentMakrs,
    deleteMarksInfo
};
