import React, { useState } from 'react';
import { Container, Card, Button } from 'react-bootstrap';
import { useLocation, useNavigate } from 'react-router-dom';
import { FaSignOutAlt } from 'react-icons/fa';
import axios from 'axios';

export function AdminProfile() {
  const location = useLocation();
  const navigate = useNavigate();
  const { userDetails } = location.state || {};
  const [message, setMessage] = useState("");

  const handleLogout = () => {
    alert("Logout successful");
    localStorage.clear();
    navigate("/");
  };

  // ✅ Find all students (with pagination)
  const FindAll = async (e) => {
    e.preventDefault();
    try {
      const page = 0; // you can make this dynamic later
      const size = 5;
      const response = await axios.get(`${import.meta.env.VITE_APP_URL}/admin/getall?page=${page}&size=${size}`);
      console.log("All students:", response.data);

      // Navigate to a separate page with list of students
      navigate('/student-list', { state: { students: response.data } });

    } catch (error) {
      console.error(error);
      setMessage('Server error while fetching students.');
    }
  };

  return (
    <div>
      <Container>
        {/* Header */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold">Admin Profile</h2>
          <div>
            <span style={{ marginRight: '15px', fontWeight: '600', fontSize: '1.1rem' }}>
              Welcome, {userDetails ? userDetails.name : 'Student'}
            </span>
            <Button variant="outline-danger" onClick={handleLogout}>
              <FaSignOutAlt className="me-2" />
              Logout
            </Button>
          </div>
        </div>

        {/* Card */}
        <Card
          className="p-4 shadow-sm text-center"
          style={{
            maxWidth: '100%',
            height: '300px',
            margin: 'auto',
            backgroundImage: 'url(/image/Template_image/RequestDemo.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            color: 'white'
          }}
        >
          <div style={{ marginTop: '200px' }}>
            <Button variant="primary" className="me-3" onClick={FindAll}>
              Find All Students
            </Button>
          </div>
        </Card>

        {/* Error */}
        {message && <p className="text-danger mt-3">{message}</p>}
      </Container>
    </div>
  );
}
