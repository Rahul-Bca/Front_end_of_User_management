import React, { useState } from 'react';
import { Container, Form, Button, Card } from 'react-bootstrap';
import './login.css';
import { validateLogin } from './loginValid';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

export function Login() {
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [errors, setErrors] = useState({});
    const [message, setMessage] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        const validationErrors = validateLogin(email, password);
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length === 0) {
            try {
                const response = await axios.post(`${import.meta.env.VITE_APP_URL}/student/login`, {
                    email: email,
                    password: password,
                });

                const result = response.data; // Ye aapka Registers object (password null)

                // Backend ne agar user return kiya to navigate karo with userDetails
                navigate('/student-profile', { state: { userDetails: result } });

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

    const handleResetPassword = () => {
        // Reset Password page pe redirect karega
        navigate("/reset-password");
    };

    return (
        <Container className="d-flex flex-column flex-md-row justify-content-center align-items-center min-vh-100 gap-4">
            <Card className="shadow login-card p-0" style={{ width: '100%', maxWidth: '400px', height: '400px' }}>
                <img
                    src="/image/Template_image/login.png"
                    alt="Login Illustration"
                    className="img-fluid rounded"
                    style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover"
                    }}
                />
            </Card>

            <Card className="shadow login-card p-4" style={{ width: '100%', maxWidth: '400px', height: '400px' }}>
                <h2 className="text-center mb-4">Login</h2>
                {message && (
                    <div className="mt-3 text-center">
                        <small className={message.includes('Successful') ? 'text-success' : 'text-danger'}>
                            {message}
                        </small>
                    </div>
                )}
                <Form onSubmit={handleSubmit} className="text-start">
                    <Form.Group controlId="formBasicEmail" className="mb-3">
                        <Form.Label>Email address</Form.Label>
                        <Form.Control
                            type="email"
                            placeholder="Enter email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            isInvalid={!!errors.email}
                            required
                        />
                        <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
                    </Form.Group>

                    <Form.Group controlId="formBasicPassword" className="mb-4">
                        <Form.Label>Password</Form.Label>
                        <Form.Control
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            isInvalid={!!errors.password}
                            required
                        />
                        <Form.Control.Feedback type="invalid">{errors.password}</Form.Control.Feedback>
                    </Form.Group>

                    <Button variant="primary" type="submit" className="w-100">
                        Login
                    </Button>
                    <Button variant="link" className="p-0 mt-3" onClick={handleResetPassword}>
                        Reset Password/Foget Password
                    </Button>


                </Form>
            </Card>
        </Container>
    );
}
