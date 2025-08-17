import React, { useState } from 'react';
import { Container, Form, Button, Card } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

export function ResetPassword() {
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState('');
    const [otpSent, setOtpSent] = useState(false);
    const [message, setMessage] = useState('');
    const [errors, setErrors] = useState({});
    const [isError, setIsError] = useState(false);

    const navigate = useNavigate();

    // Simple email validation
    const validateEmail = (email) => {
        const errors = {};
        if (!email.trim()) {
            errors.email = 'Email is required';
        } else if (!/\S+@\S+\.\S+/.test(email)) {
            errors.email = 'Invalid email format';
        }
        return errors;
    };

    const handleSendOtp = async (e) => {
        e.preventDefault();

        const validationErrors = validateEmail(email);
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0) {
            try {
                const response = await fetch(`${import.meta.env.VITE_APP_URL}/password-forgot`, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email }),
                });

                const data = await response.text();

                if (!response.ok) {
                    setIsError(true);
                    setMessage(data);
                    return;
                }

                setIsError(false);
                setMessage(data);

                if (data.includes('OTP sent')) {
                    setOtpSent(true);
                }
            } catch (error) {
                setIsError(true);
                setMessage('Server error! Please try again later.');
                console.error(error);
            }
        }
    };

    const handleVerifyOtp = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(`${import.meta.env.VITE_APP_URL}/verify-resetotp`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, otp }),
            });

            const data = await response.text(); // data is a string

            if (!response.ok) {
                setIsError(true);
                setMessage(data);
                return;
            }

            setIsError(false);
            setMessage(data);

            // Check success by matching text
            if (data.trim().toLowerCase().includes("new password generated")) {
                alert('New password changed successfully and sent to your email!');

                // Reset form fields
                setEmail('');
                setOtp('');
                setOtpSent(false);

                navigate('/');
            }
        } catch (error) {
            setIsError(true);
            setMessage('Server error! Please try again later.');
            console.error(error);
        }
    };


    return (
        <Container className="d-flex flex-column flex-md-row justify-content-center align-items-center min-vh-100 gap-4">
            <Card className="shadow register-card p-0" style={{ width: '100%', maxWidth: '400px', height: '380px' }}>
                <img
                    src="/image/Template_image/reset_pass.png"
                    alt="Reset Password Illustration"
                    className="img-fluid rounded"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
            </Card>

            <Card className="shadow register-card p-4" style={{ width: '100%', maxWidth: '400px', height: '380px' }}>
                <h2 className="text-center mb-4">Reset Password</h2>

                <Form onSubmit={otpSent ? handleVerifyOtp : handleSendOtp} className="text-start">
                    {/* Email */}
                    <Form.Group controlId="formBasicEmail" className="mb-3">
                        <Form.Label>Enter Email</Form.Label>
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
                    <div className={`mt-3 text-center ${isError ? 'text-danger' : 'text-success'}`}>
                        <small>{message}</small>
                    </div>
                )}
            </Card>
        </Container>
    );
}
