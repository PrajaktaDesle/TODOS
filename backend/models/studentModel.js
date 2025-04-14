const pool = require("../config/db");

// Get all students
const getAllStudents = async () => {
  const [rows] = await pool.execute("SELECT * FROM students");
  return rows;
};

// Get a student by ID
const getStudentById = async (id) => {
  const [rows] = await pool.execute("SELECT * FROM students WHERE id = ?", [
    id,
  ]);
  return rows[0];
};

// Create a new student
// const createStudent = async (createStudent) => {
//   const student = createStudent
//   delete student.status
//   student.status = 1
//   console.log('model having student data------>', student)
//   const [result] = await pool.execute('INSERT INTO students (name,email,age,status) VALUES (?, ?, ?, ?)', [student.name, student.email, student.age, student.status]);
//   // console.log('query result in model --------->', result)
//   if (result && result.insertId) {
//     // const student_id = result.insertId

//     console.log('Inserted student ID:', result.insertId);
//     return result.insertId;
//   } else {
//     console.log('No insertId in the result');
//     return null;
//   }

// };
const createStudent = async (createStudent) => {
  const student = createStudent;
  student.status = 1;

  try {
    const [studentResult] = await pool.execute(
      "INSERT INTO students (name, email, age, status) VALUES (?, ?, ?, ?)",
      [student.name, student.email, student.age, student.status]
    );

    if (!studentResult.insertId) {
      throw new Error("Failed to insert student");
    }

    const studentId = studentResult.insertId;

    // Define subject-mark pairs
    const marksData = [
      ["english", student.english],
      ["math", student.math],
      ["science", student.science],
    ];
    for (const [subject, marks] of marksData) {
      await pool.execute(
        "INSERT INTO marks (student_id, subject, marks) VALUES (?, ?, ?)",
        [studentId, subject, marks]
      );
    }

    console.log("Student and marks inserted successfully");
    return studentId;
  } catch (err) {
    console.error("Transaction failed:", err);
    throw err;
  } finally {
    console.log("success");
  }
};

// Update student details
const updateStudent = async (id, student) => {
  const { name, age, email, status } = student;
  const [result] = await pool.query(
    "UPDATE students SET name = ?, email = ? , age = ? WHERE id = ?",
    [name, email, age, id]
  );
  // console.log('result in model--------->', result)
  return result.affectedRows;
};

// Delete a student
const deleteStudent = async (id) => {
  const [result] = await pool.execute("DELETE FROM students WHERE id = ?", [
    id,
  ]);
  return result.affectedRows;
};

// retrive single student information with there id
const getStudentdetailsWithMarks = async (id) => {
  // console.log("model for marks of student------->", id);
  const [rows] = await pool.execute(
    `SELECT s.id, s.name, s.email, s.age, s.status, m.marks, m.subject, s.created_at, s.updated_at FROM student.students AS s LEFT JOIN marks m ON s.id = m.student_id WHERE s.id = ${id};`,
    [id]
  );
  return rows;
};
module.exports = {
  getAllStudents,
  getStudentById,
  createStudent,
  updateStudent,
  deleteStudent,
  getStudentdetailsWithMarks,
};
