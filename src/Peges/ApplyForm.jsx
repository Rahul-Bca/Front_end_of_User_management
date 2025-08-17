import React, { useState } from 'react';
import { Form, Button, Container, Row, Col } from 'react-bootstrap';
import axios from 'axios';
import { useNavigate, useLocation } from 'react-router-dom';
import { FaSignOutAlt } from 'react-icons/fa';

function ApplyForm() {
  const navigate = useNavigate();
  const location = useLocation();
  const { userDetails } = location.state || {};

  const [form, setForm] = useState({
    name: '',
    fatherName: '',
    motherName: '',
    gender: '',
    dateOfBirth: '',
    state: '',
    district: '',
    block: '',
    pincode: '',
    phoneNumber: '',
    village: '',
    qualification: '',
    userId: userDetails?.id || '' // userId dynamically set
  });

  const handleLogout = () => {
    alert("Logout successful");
    localStorage.clear();
    navigate("/login");
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    await axios.post(`${import.meta.env.VITE_APP_URL}/form/submit`, form);
    alert("Form submitted successfully!");

    // Reset form fields
    setForm({
      name: '',
      fatherName: '',
      motherName: '',
      gender: '',
      dateOfBirth: '',
      state: '',
      district: '',
      block: '',
      pincode: '',
      phoneNumber: '',
      village: '',
      qualification: '',
      userId: userDetails?.id || ''
    });

    // Navigate to student profile with userDetails
    navigate('/student-profile', { state: { userDetails: userDetails } });

  } catch (error) {
    console.error(error);
    alert("Submission failed.");
  }
};


  return (
    <Container className="mt-5">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h3 className="text-center">Application Form</h3>
        <Button variant="outline-danger" onClick={handleLogout}>
          <FaSignOutAlt className="me-2" />
          Logout
        </Button>
      </div>

      <Form onSubmit={handleSubmit} className="text-start">
        <Row>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Full Name</Form.Label>
              <Form.Control type="text" name="name" onChange={handleChange} value={form.name} required />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Father's Name</Form.Label>
              <Form.Control type="text" name="fatherName" onChange={handleChange} value={form.fatherName} required />
            </Form.Group>
          </Col>
        </Row>

        <Row>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Mother's Name</Form.Label>
              <Form.Control type="text" name="motherName" onChange={handleChange} value={form.motherName} required />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Gender</Form.Label>
              <Form.Select name="gender" onChange={handleChange} value={form.gender} required>
                <option value="">--Select--</option>
                <option>Male</option>
                <option>Female</option>
              </Form.Select>
            </Form.Group>
          </Col>
        </Row>

        <Row>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Date of Birth</Form.Label>
              <Form.Control type="date" name="dateOfBirth" onChange={handleChange} value={form.dateOfBirth} required />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Phone Number</Form.Label>
              <Form.Control type="text" name="phoneNumber" onChange={handleChange} value={form.phoneNumber} />
            </Form.Group>
          </Col>
        </Row>

        <Row>
          <Col md={3}>
            <Form.Group className="mb-3">
              <Form.Label>State</Form.Label>
              <Form.Control type="text" name="state" onChange={handleChange} value={form.state} />
            </Form.Group>
          </Col>
          <Col md={3}>
            <Form.Group className="mb-3">
              <Form.Label>District</Form.Label>
              <Form.Control type="text" name="district" onChange={handleChange} value={form.district} />
            </Form.Group>
          </Col>
          <Col md={3}>
            <Form.Group className="mb-3">
              <Form.Label>Block</Form.Label>
              <Form.Control type="text" name="block" onChange={handleChange} value={form.block} />
            </Form.Group>
          </Col>
          <Col md={3}>
            <Form.Group className="mb-3">
              <Form.Label>Pincode</Form.Label>
              <Form.Control type="text" name="pincode" onChange={handleChange} value={form.pincode} />
            </Form.Group>
          </Col>
        </Row>

        <Row>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Village</Form.Label>
              <Form.Control type="text" name="village" onChange={handleChange} value={form.village} />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group className="mb-3">
              <Form.Label>Qualification</Form.Label>
              <Form.Control type="text" name="qualification" onChange={handleChange} value={form.qualification} />
            </Form.Group>
          </Col>
        </Row>

        <div className="text-center">
          <Button variant="primary" type="submit">Submit Form</Button>
        </div>
      </Form>
    </Container>
  );
}

export default ApplyForm;
