import React, { useState } from 'react';
import './SellerLogin.css'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function SellerLogin({ onSellerLogin }) {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData({ ...formData, [id]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:2024/checksellerlogin', formData);
      if (response.data) {
        onSellerLogin();
        localStorage.setItem("seller", JSON.stringify(response.data));
        navigate("/sellerhome");
      } else {
        setMessage("Login Failed");
        setError("");
      }
    } catch (error) {
      setMessage("");
      setError(error.message);
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2 className="login-title">Seller Login</h2>
        {message && <h4 className="error-message">{message}</h4>}
        {error && <h4 className="error-message">{error}</h4>}

        <form onSubmit={handleSubmit} className="login-form">
          <div className="input-group">
            <input
              type="email"
              id="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Username"
              required
            />
          </div>
          <div className="input-group">
            <input
              type="password"
              id="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              required
            />
          </div>
          <div className="register-link">
            <u><a onClick={() => navigate('/sellerregistration')}>Register here?</a></u>
          </div>
          <button type="submit" className="login-button">Login</button>
        </form>
      </div>
    </div>
  );
}