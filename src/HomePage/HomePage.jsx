// src/pages/Home.jsx
import { Container, Carousel, Row, Col, Card, } from 'react-bootstrap';
import './Home.css'; // Custom CSS for sizing
export function HomePage() {
  return (

    <>

      <Container className="mt-4">
        <h1 className="text-center mb-4">Welcome to plateform</h1>

        <Carousel className="custom-carousel mx-auto">
          <Carousel.Item>
            <img
              className="d-block w-100 carousel-img"
              src="/image/Template_image/template1.jpg"
              alt="First slide"
            />
            <Carousel.Caption>
              <h3>Manage Students Easily</h3>
              <p>Add, edit and track student records in one place.</p>
            </Carousel.Caption>
          </Carousel.Item>

          <Carousel.Item>
            <img
              className="d-block w-100 carousel-img"
              src="/image/Template_image/template2.jpg"
              alt="Second slide"
            />
            <Carousel.Caption>
              <h3>Organized Dashboard</h3>
              <p>View and manage student data with ease.</p>
            </Carousel.Caption>
          </Carousel.Item>

          <Carousel.Item>
            <img
              className="d-block w-100 carousel-img"
              src="/image/Template_image/template3.jpg"
              alt="Third slide"
            />
            <Carousel.Caption>
              <h3>Secure Access</h3>
              <p>Only authorized users can access student data.</p>
            </Carousel.Caption>
          </Carousel.Item>

        </Carousel>

      </Container>
      {/* next section */}
      <Container className="mt-4">
        <Row>
          <Col md={6} >
            <Card style={{ border: "none" }}>
              <Card.Img
                variant="top"
                src="/image/Template_image/intro.png"
                style={{ height: "250px", objectFit: "cover" }}
              />
            </Card>
          </Col>
          <Col md={6}>
            <Card style={{ border: "none" }}>
              <Card.Body>
                <p style={{ textAlign: "justify", fontSize: "1.1rem", lineHeight: "1.6" }}>The Recruitment Portal is a web-based platform where users can create accounts and submit application forms.
                  It features separate user and admin modules with JWT-based authentication.
                  Admins can view, filter, and manage applicant data efficiently.
                  The portal includes a responsive UI, image carousel, and a structured dashboard design.

                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* next section */}
      <Container className="mt-4">
        <Row>
          <Col md={6}>
            <Card style={{ border: "none" }}>
              <Card style={{ border: "none" }}>
                <Card.Img
                  variant="top"
                  src="/image/Template_image/eagle.png"
                  style={{ height: "250px", objectFit: "cover" }}
                />
              </Card>
            </Card>
          </Col>
          <Col md={6}>
            <Card style={{ border: "none" }}>
              <Card.Body>

                <p style={{ textAlign: "justify", fontSize: "1.1rem", lineHeight: "1.6" }}>User-Friendly InterfaceEasy navigation with a clean and responsive design for both desktop and mobile users.
                  Secure AuthenticationJWT-based login ensures data protection and restricted access.
                  Efficient Data Management Admins can quickly view, filter, and update applicant details.
                  Time-Saving Eliminates manual paperwork and speeds up the recruitment process.
                  Scalable Design Can be easily expanded to support more features and larger user bases.
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Footer */}

      <footer className="mt-4" style={{ backgroundColor: "#222", color: "#fff", padding: "20px 0" }}>
        <Container>
          <Row>
            <Col md={6}>
              <h5>Recruitment</h5>
              <p>Empowering recruitment with transparency and efficiency.</p>
            </Col>

            <Col md={6}>
              <h5>Contact</h5>
              <p>Email: bcastudent04@gmail.com</p>
              <p>Phone: +91 7765954194</p>
            </Col>
          </Row>
          <hr style={{ borderColor: "#444" }} />
          <p className="text-center m-0">© {new Date().getFullYear()}  Recruitment. All Rights Reserved.</p>
        </Container>
      </footer>
    </>

  );
}


