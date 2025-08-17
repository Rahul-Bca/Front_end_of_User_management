import React, { useState } from 'react';
import { Container, Card, Button } from 'react-bootstrap';
import { useLocation, useNavigate } from 'react-router-dom';
import { FaSignOutAlt } from 'react-icons/fa';
import axios from 'axios'; // ✅ Missing import added

export function StudentProfile() {
  const location = useLocation();
  const navigate = useNavigate();
  const { userDetails } = location.state || {};
  const [message, setMessage] = useState(""); // ✅ Missing state added

  const handleLogout = () => {
    alert("Logout successful");
    localStorage.clear();
    navigate("/");
  };

  const GoToApply = async (e) => {
    e.preventDefault();

    try {
      if (!userDetails?.id) {
        alert("User ID not found. Please log in again.");
        return;
      }

      // ✅ Backend request with userId
      const response = await axios.get(`${import.meta.env.VITE_APP_URL}/form/check-apply/${userDetails.id}`);

      const alreadyApplied = response.data;
      if (alreadyApplied === "Application already submitted.") {
        alert("You have already applied successfully!");
        return;
      }

      // ✅ Navigate to Apply page if not already applied
      navigate('/apply', { state: { userDetails } });

    } catch (error) {
      console.error(error);
      setMessage('Server error! Please try again later.');
    }
  };

  const GoToPrint = async (e) => {
    e.preventDefault();

    try {
      if (!userDetails?.id) {
        alert("User ID not found. Please log in again.");
        return;
      }

      // ✅ Backend request with userId
      const response = await axios.get(`${import.meta.env.VITE_APP_URL}/form/check-apply/${userDetails.id}`);

      const alreadyApplied = response.data;
      if (alreadyApplied === "Application already submitted.") {
        navigate('/print', { state: { userDetails } })

      } else {
        alert("Not found -> Go for Apply!");
      }

      // ✅ Navigate to Apply page if not already applied

    } catch (error) {
      console.error(error);
      setMessage('Server error! Please try again later.');
    }
  };

  return (
    <div>
      <Container>
        {/* Header with Welcome + Name */}
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="fw-bold">Student Profile</h2>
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
            height: '400px',
            margin: 'auto',
            backgroundImage: 'url(/image/Template_image/librerypicture2.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            color: 'white'
          }}
        >
          <div style={{ marginTop: '300px' }}>
            <Button variant="primary" className="me-3" onClick={GoToApply}>
              Go to Apply Form
            </Button>
            <Button variant="secondary" onClick={GoToPrint}>
              Go to Print Page
            </Button>
          </div>
        </Card>

        {/* Error message */}
        {message && <p className="text-danger mt-3">{message}</p>}
      </Container>
    </div>
  );
}
