import React from 'react';
import { Link } from "react-router-dom";
import Card from "react-bootstrap/Card";
import Col from "react-bootstrap/Col";
import Row from "react-bootstrap/Row";
import admin from "../images/admin.jpg";
import userimage from "../images/userimage.png";
import seller from "../images/seller.png";
import "./Login.css"; // Add a separate CSS file for styling

export default function Login() {
    return (
        <div className="login-container">
            <h2 className="login-title">Choose Your Login Role</h2>
            <Row xs={1} md={3} className="g-4">
                <Col>
                    <Link to="/adminlogin" className="login-card">
                        <Card className="custom-card">
                            <Card.Img variant="top" src={admin} className="card-img" />
                            <Card.Body>
                                <Card.Title className="card-title">Admin Login</Card.Title>
                            </Card.Body>
                        </Card>
                    </Link>
                </Col>

                <Col>
                    <Link to="/userlogin" className="login-card">
                        <Card className="custom-card">
                            <Card.Img variant="top" src={userimage} className="card-img" />
                            <Card.Body>
                                <Card.Title className="card-title">User Login</Card.Title>
                            </Card.Body>
                        </Card>
                    </Link>
                </Col>

                <Col>
                    <Link to="/sellerlogin" className="login-card">
                        <Card className="custom-card">
                            <Card.Img variant="top" src={seller} className="card-img" />
                            <Card.Body>
                                <Card.Title className="card-title">Seller Login</Card.Title>
                            </Card.Body>
                        </Card>
                    </Link>
                </Col>
            </Row>
        </div>
    );
}