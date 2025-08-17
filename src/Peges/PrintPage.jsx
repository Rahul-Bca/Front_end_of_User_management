import React, { useEffect, useState } from 'react';
import { Button, Container, Card, Table, Row, Col } from 'react-bootstrap';
import { useNavigate, useLocation } from 'react-router-dom';
import { FaSignOutAlt, FaPrint } from 'react-icons/fa';
import axios from 'axios';
import './PrintPage.css';

function PrintPage() {
  const [formData, setFormData] = useState(null);
  const navigate = useNavigate();
  const location = useLocation();

  const { userDetails } = location.state || {};

  useEffect(() => {
    if (!userDetails?.id) {
      alert("User ID not found. Please log in again.");
      navigate("/login");
      return;
    }

    axios
      .get(`${import.meta.env.VITE_APP_URL}/form/print/${userDetails.id}`)
      .then((res) => {
        console.log("Form data:", res.data);
        setFormData(Array.isArray(res.data) ? res.data[0] : res.data);
      })
      .catch((err) => {
        console.error("Error fetching form data", err);
      });
  }, [userDetails, navigate]);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  const handlePrint = () => {
    setTimeout(() => {
      window.print();
    }, 300);
  };

  if (!formData) {
    return (
      <Container>
        <h4>Loading...</h4>
      </Container>
    );
  }

  return (
    <Container className="mt-4 print-container">

      {/* ✅ Top Row for Buttons */}
      <Row className="mb-3 no-print">
        <Col className="text-end">
          <Button variant="success" className="me-2" onClick={handlePrint}>
            <FaPrint className="me-1" /> Print
          </Button>
          <Button variant="danger" onClick={handleLogout}>
            <FaSignOutAlt className="me-1" /> Logout
          </Button>
        </Col>
      </Row>

      <Card className="p-4 shadow-lg print-card">
        <div className="text-center mb-4">
          <h2 className="form-title">Application Form</h2>
        </div>
        <div className="image-placeholder text-center mb-3">
          <img
            src="/image/Template_image/print.png"
            alt="Applicant"
            className="profile-photo"
          />
        </div>



        <Table bordered className="form-table" responsive>
          <tbody>
            <tr>
              <th>Full Name</th>
              <td>{formData.name}</td>
              <th>Father's Name</th>
              <td>{formData.fatherName}</td>
            </tr>
            <tr>
              <th>Mother's Name</th>
              <td>{formData.motherName}</td>
              <th>Gender</th>
              <td>{formData.gender}</td>
            </tr>
            <tr>
              <th>DOB</th>
              <td>{formData.dateOfBirth}</td>
              <th>Mobile</th>
              <td>{formData.phoneNumber}</td>
            </tr>
            <tr>
              <th>State</th>
              <td>{formData.state}</td>
              <th>District</th>
              <td>{formData.district}</td>
            </tr>
            <tr>
              <th>Block</th>
              <td>{formData.block}</td>
              <th>Village</th>
              <td>{formData.village}</td>
            </tr>
            <tr>
              <th>Qualification</th>
              <td>{formData.qualification}</td>
              <th>Student Id</th>
              <td>{formData.id}</td>
            </tr>
          </tbody>
        </Table>
        {/* ✅ Signature Section */}

        <Col className="text-end">
          <div className="signature-box text-center">
            <img
              src="/image/Template_image/signature.jpeg" // ✅ apna signature image ka path
              alt="Signature"
              style={{
                width: "200px",
                height: "auto",
                objectFit: "contain"
              }}
            />
            <p><b>Signature of Applicant</b></p>
            <p><b>Date:</b> {new Date().toLocaleDateString()}</p>
          </div>
        </Col>
      </Card>
    </Container>
  );
}

export default PrintPage;
