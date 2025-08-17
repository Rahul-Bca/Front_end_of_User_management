import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Table, Button } from 'react-bootstrap';

export default function StudentList() {
  const [students, setStudents] = useState([]);
  const [page, setPage] = useState(0); // Current page
  const [totalPages, setTotalPages] = useState(0);

  // Fetch students from backend
  const fetchStudents = async (pageNumber) => {
    try {
      const size = 5; // 5 records per page
      const response = await axios.get(`${import.meta.env.VITE_APP_URL}/admin/getall?page=${pageNumber}&size=${size}`);

      console.log("All students:", response.data);

      // Assuming backend returns: { content: [...], totalPages: X }
      setStudents(response.data.content);
      setTotalPages(response.data.totalPages);
      setPage(pageNumber);
    } catch (error) {
      console.error(error);
    }
  };

  // Logout function
  
  useEffect(() => {
    fetchStudents(0);
  }, []);

  return (
    <div className="container mt-4">
      <h2>Student List</h2>
      

      <Table striped bordered hover>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Father's Name</th>
            <th>Mother's Name</th>
            <th>Date of Birth</th>
            <th>Gender</th>
            <th>Phone Number</th>
            <th>Qualification</th>
            <th>State</th>
            <th>District</th>
            <th>Block</th>
            <th>Pincode</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.user?.id}</td>
              <td>{student.name}</td>
              <td>{student.fatherName}</td>
              <td>{student.motherName}</td>
              <td>{student.dateOfBirth}</td>
              <td>{student.gender}</td>
              <td>{student.phoneNumber}</td>
              <td>{student.qualification}</td>
              <td>{student.state}</td>
              <td>{student.district}</td>
              <td>{student.block}</td>
              <td>{student.pincode}</td>
              <td>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>

      {/* Pagination Controls */}
      <div className="d-flex justify-content-center mt-3">
        <Button
          disabled={page === 0}
          onClick={() => fetchStudents(page - 1)}
        >
          Prev
        </Button>
        <span className="mx-3">Page {page + 1} of {totalPages}</span>
        <Button
          disabled={page === totalPages - 1}
          onClick={() => fetchStudents(page + 1)}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
