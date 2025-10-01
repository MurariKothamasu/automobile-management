import React, { useState } from 'react';
import './UserLogin.css'
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

export default function UserLogin({ onUserLogin }) {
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
      const response = await axios.post('http://localhost:2024/checkuserlogin', formData);
      if (response.data != null) {
        onUserLogin();
        localStorage.setItem("user", JSON.stringify(response.data));
        navigate("/userhome");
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
        <h3 className="login-title">User Login</h3>
        {message ? <h4 className="login-message">{message}</h4> : <h4 className="login-error">{error}</h4>}

        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <input
              type="email"
              id="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          <div className="input-group">
            <input
              type="password"
              id="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="register-link">
            <a onClick={() => navigate('/registration')}>Don't have an account? Register here</a>
          </div>

          <button type="submit" className="login-button">Login</button>
        </form>
      </div>
    </div>
  );
}