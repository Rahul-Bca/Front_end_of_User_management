import React, { useState } from 'react';
import { Container, Form, Button, Card } from 'react-bootstrap';
import { validateRegister } from './registerValid';
import { useNavigate } from 'react-router-dom';

export function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();

  const handleSendOtp = async (e) => {
    e.preventDefault();

    const validationErrors = validateRegister(name, email, mobile);
    setErrors(validationErrors);


    if (Object.keys(validationErrors).length === 0) {

      try {
        const response = await fetch(`${import.meta.env.VITE_APP_URL}/register`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ name, email, mobile }),
        });

        const data = await response.text();
        setMessage(data);

        if (data.includes('OTP sent')) {
          setOtpSent(true);
        }
      } catch (error) {
        // Agar backend ne RuntimeException throw kiya to wo error.response me hoga
        if (error.response && error.response.data) {
          setMessage(error.response.data);
        } else {
          setMessage('Server error! Please try again later.');
        }
        console.error(error);
      }
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();

    const response = await fetch(`${import.meta.env.VITE_APP_URL}/verify-otp`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ name, email, otp }),
    });

    const data = await response.text();
    setMessage(data);
    alert("Register Successfully!");
    navigate("/");
  };


  return (
    <Container className="d-flex flex-column flex-md-row justify-content-center align-items-center min-vh-100 gap-4">
      <Card className="shadow register-card p-0" style={{ width: '100%', maxWidth: '400px', height: '420px' }}>
        <img src="/image/Template_image/sinup.png" alt="Register Illustration" className="img-fluid rounded" style={{
          width: "100%",
          height: "100%",
          objectFit: "cover"
        }} />
      </Card>

      <Card className="shadow register-card p-4" style={{ width: '100%', maxWidth: '400px' }}>
        <h2 className="text-center mb-4">Register</h2>

        <Form onSubmit={otpSent ? handleVerifyOtp : handleSendOtp} className="text-start">

          {/* Name */}
          <Form.Group controlId="formBasicName" className="mb-3">
            <Form.Label>Full Name</Form.Label>
            <Form.Control
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter your name"
              isInvalid={!!errors.name}
              required
              disabled={otpSent}
            />
            <Form.Control.Feedback type="invalid">{errors.name}</Form.Control.Feedback>
          </Form.Group>

          {/* Email */}
          <Form.Group controlId="formBasicEmail" className="mb-3">
            <Form.Label>Email address</Form.Label>
            <Form.Control
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email"
              isInvalid={!!errors.email}
              required
              disabled={otpSent}
            />
            <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
          </Form.Group>

          {/* Mobile */}
          <Form.Group controlId="formBasicMobile" className="mb-3">
            <Form.Label>Mobile No.</Form.Label>
            <Form.Control
              type="text"
              value={mobile}
              onChange={(e) => {
                const value = e.target.value;
                if (/^\d{0,10}$/.test(value)) {
                  setMobile(value);
                }
              }}

              placeholder="Enter Mobile No."
              isInvalid={!!errors.mobile}
              required
              disabled={otpSent}
            />
            <Form.Control.Feedback type="invalid">{errors.mobile}</Form.Control.Feedback>
          </Form.Group>

          {/* OTP (only after sending) */}
          {otpSent && (
            <Form.Group controlId="formOtp" className="mb-3">
              <Form.Label>Enter OTP</Form.Label>
              <Form.Control
                type="text"
                value={otp}
                onChange={(e) => setOtp(e.target.value)}
                placeholder="Enter OTP"
                required
              />
            </Form.Group>
          )}

          <Button variant="primary" type="submit" className="w-100">
            {otpSent ? 'Verify OTP' : 'Send OTP'}
          </Button>

        </Form>

        {message && (
          <div className="mt-3 text-center text-success">
            <small>{message}</small>
          </div>
        )}
      </Card>
    </Container>
  );
}
