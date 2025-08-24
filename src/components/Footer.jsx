import React from 'react'
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { PiLinkedinLogoLight } from "react-icons/pi";
import { PiInstagramLogoLight } from "react-icons/pi";
import { CiFacebook } from "react-icons/ci";

function Footer() {
    return (
        <footer style={{ backgroundColor: "var(--green)" }} className="text-light py-4 mt-5  fixed-bottom">
            <Container>
                <Row className="d-flex flex-wrap justify-content-between align-items-start text-center text-md-start">

                    <Col xs={12} md={4} className="mb-3">
                        <img width={120} src="/logowhite.png" alt="FarmEasy" className="img-fluid mb-2" />
                        <p className="small ps-1">Because healthcare deserves efficiency.</p>
                    </Col>

                    <Col xs={6} md={4} className="mb-3">
                        <h6 className="fw-bold">Quick Links</h6>
                        <ul className="list-unstyled">
                            <li><a href="#home" className="text-light text-decoration-none">Home</a></li>
                            <li><a href="#bills" className="text-light text-decoration-none">Bills</a></li>
                            <li><a href="#users" className="text-light text-decoration-none">Users</a></li>
                            <li><a href="#about" className="text-light text-decoration-none">About</a></li>
                        </ul>
                    </Col>

                    <Col xs={6} md={4} className="mb-3">
                        
                        <div className="d-flex flex-column align-items-start">
                            <h6 className="fw-bold">Contact</h6>
                            <p className="mb-1">pharmeasy.com</p>
                            <p className="mb-1">+91 98765 43210</p>
                            <p>Kochi, Kerala</p>
                            <div className="d-flex justify-content-center justify-content-md-start gap-4">
                                <CiFacebook size={30} />
                                <PiInstagramLogoLight size={30} />
                                <PiLinkedinLogoLight size={30} />
                            </div>
                        </div>
                    </Col>
                </Row>
                <hr className="border-light" />
                <p className="text-center small mb-0">
                    &copy; {new Date().getFullYear()} PharmEasy. All rights reserved.
                </p>
            </Container>
        </footer>
    )
}

export default Footer;
