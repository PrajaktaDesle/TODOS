import React, { useEffect, useState } from "react";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Modal from "react-bootstrap/Modal";
import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import axios from "axios";
import "primereact/resources/themes/lara-light-cyan/theme.css";
import Swal from "sweetalert2";
import withReactContent from "sweetalert2-react-content";
import { FaEdit, FaTrash } from "react-icons/fa";

const MySwal = withReactContent(Swal);

const Student = () => {
  const [show, setShow] = useState(false);
  // const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);
  const [students, setStudents] = useState([]);
  const [editId, setEditId] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [studentMarks, setStudentMarks] = useState([]);

  console.log(students);
  // Fetch data on mount
  const fetchStudents = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/student/list"
      );
      setStudents(response.data);
    } catch (error) {
      console.error("Error fetching students:", error);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
    english: "",
    math: "",
    science: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleClose = () => {
    setShow(false);

    // reset edit mode
    setEditId(null);

    // reset form fields
    setFormData({
      name: "",
      email: "",
      age: "",
      english: "",
      math: "",
      science: "",
    });
  };

  // submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editId) {
        // Edit/Update student
        const response = await axios.put(
          `http://localhost:5000/api/student/${editId}`,
          formData
        );
        console.log("Student updated:", response.data);
        setFormData({ name: "", email: "", age: "" }); // reset form
        await MySwal.fire(
          "Updated!",
          "Student updated successfully.",
          "success"
        );
      } else {
        // Create new student
        const response = await axios.post(
          "http://localhost:5000/api/student",
          formData
        );
        console.log("Student created:", response.data);
        setFormData({ name: "", email: "", age: "" });
        await MySwal.fire("Created!", "Student added successfully!", "success");
      }

      handleClose();
      fetchStudents();
      setEditId(null);
      setFormData({ name: "", email: "", age: "" });
    } catch (error) {
      console.error("Error submitting form:", error);
      MySwal.fire("Error!", "Failed to submit form.", "error");
    }
  };

  const handleEdit = (student) => {
    setFormData({
      name: student.name,
      email: student.email,
      age: student.age,
      english: student.english || "",
      math: student.math || "",
      science: student.science || "",
    });
    setEditId(student.id);
    setShow(true);
  };
  const handleDelete = async (id) => {
    const result = await MySwal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
      cancelButtonText: "Cancel",
    });
    // console.log("isConfiremesd", result);
    if (result.isConfirmed) {
      try {
        await axios.delete(`http://localhost:5000/api/student/${id}`);
        MySwal.fire("Deleted!", "Student has been deleted.", "success");
        fetchStudents(); // refresh table
      } catch (error) {
        console.error("Error deleting student:", error);
        MySwal.fire("Error!", "Failed to delete student.", "error");
      }
    }
  };

  const actionTemplate = (rowData) => {
    return (
      <div className="d-flex gap-3">
        <FaEdit
          onClick={() => handleEdit(rowData)}
          style={{ cursor: "pointer", color: "orange", fontSize: "18px" }}
          title="Edit"
        />
        <FaTrash
          onClick={() => handleDelete(rowData.id)}
          style={{ cursor: "pointer", color: "red", fontSize: "18px" }}
          title="Delete"
        />
      </div>
    );
  };
  const handleStudentClick = async (student) => {
    setSelectedStudent(student);
    setShowDetailsModal(true);
    try {
      const response = await axios.get(
        `http://localhost:5000/api/student/${student.id}`
      );
      setSelectedStudent(student);
      const cleanedMarks = response.data.map(({ subject, marks }) => ({
        subject,
        marks,
      }));
      setStudentMarks(cleanedMarks);

      //   setStudentMarks(response.data);
      console.log(studentMarks);
      setShowDetailsModal(true);
    } catch (error) {
      console.error("Failed to fetch student marks:", error);
    }
  };

  return (
    <Container>
      <h2>Students List</h2>
      <Row className="mt-5">
        <Col xs={12} md={6}></Col>
        <Col xs={12} md={6}>
          <div className="text-end">
            <Button variant="primary" onClick={handleShow}>
              Create Student
            </Button>
          </div>
          <Modal show={show} onHide={handleClose} animation={false}>
            <Modal.Header closeButton></Modal.Header>
            <Modal.Body>
              <Form onSubmit={handleSubmit}>
                {/* Name */}
                <Form.Group className="mb-3" controlId="formBasicName">
                  <Form.Label>Name</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter Name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                  />
                </Form.Group>

                {/* Email */}
                <Form.Group className="mb-3" controlId="formBasicEmail">
                  <Form.Label>Email address</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="Enter email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                </Form.Group>

                {/* Age */}
                <Form.Group className="mb-3" controlId="formBasicAge">
                  <Form.Label>Age</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter Age"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                  />
                </Form.Group>

                {!editId && (
                  <Form.Group className="mb-3">
                    <Form.Label>Enter Subject Marks</Form.Label>

                    <Form.Control
                      type="text"
                      placeholder="English"
                      name="english"
                      value={formData.english || ""}
                      onChange={handleChange}
                      className="mb-2"
                    />

                    <Form.Control
                      type="text"
                      placeholder="Math"
                      name="math"
                      value={formData.math || ""}
                      onChange={handleChange}
                      className="mb-2"
                    />

                    <Form.Control
                      type="text"
                      placeholder="Science"
                      name="science"
                      value={formData.science || ""}
                      onChange={handleChange}
                    />
                  </Form.Group>
                )}

                <Button variant="primary" type="submit">
                  Submit
                </Button>
              </Form>
            </Modal.Body>
            <Modal.Footer></Modal.Footer>
          </Modal>
        </Col>
      </Row>
      <Row className="mt-5">
        <Col>
          <DataTable
            value={students}
            showGridlines
            stripedRows
            paginator
            rows={5}
            dataKey="id"
            filterDisplay="row"
          >
            {/* <Column field="id" header="StudentId" /> */}
            <Column
              field="id"
              header="StudentId"
              body={(rowData) => (
                <span onClick={() => handleStudentClick(rowData)}>
                  {rowData.id}
                </span>
              )}
              sortable
            />

            <Column field="name" header="Name" sortable />
            <Column field="email" header="Email" sortable />
            <Column field="age" header="Age" sortable />
            <Column
              header="Action"
              body={(rowData) => actionTemplate(rowData)}
            />
          </DataTable>
          <Modal
            show={showDetailsModal}
            onHide={() => setShowDetailsModal(false)}
          >
            <Modal.Header closeButton>
              <Modal.Title>Student Details</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              {selectedStudent && (
                <>
                  <p>
                    <strong>ID:</strong> {selectedStudent.id}
                  </p>
                  <p>
                    <strong>Name:</strong> {selectedStudent.name}
                  </p>
                  <hr />
                  <h5>Marks</h5>

                  <DataTable
                    value={studentMarks}
                    showGridlines
                    stripedRows
                    dataKey="subject"
                    filterDisplay="row"
                  >
                    <Column field="subject" header="Subject" />
                    <Column field="marks" header="Marks" />
                  </DataTable>

                  <Modal
                    show={showDetailsModal}
                    onHide={() => setShowDetailsModal(false)}
                  >
                    <Modal.Header closeButton>
                      <Modal.Title>Student Details</Modal.Title>
                    </Modal.Header>
                    <Modal.Body>
                      {selectedStudent && (
                        <>
                          <hr />
                          <h5>Subject Marks</h5>
                          <ul>
                            {studentMarks.map((item, index) => (
                              <li key={index}>
                                <strong>{item.subject}</strong>: {item.marks}
                              </li>
                            ))}
                          </ul>
                        </>
                      )}
                    </Modal.Body>
                    <Modal.Footer>
                      <Button
                        variant="secondary"
                        onClick={() => setShowDetailsModal(false)}
                      >
                        Close
                      </Button>
                    </Modal.Footer>
                  </Modal>
                </>
              )}
            </Modal.Body>
          </Modal>
        </Col>
      </Row>
    </Container>
  );
};

export default Student;
