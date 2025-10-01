import React, { useState } from 'react';
import axios from 'axios';
import './Registration.css'

export default function Registration() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:2024/insertuser', formData);
      if (response.status === 200) {
        setFormData({ email: '', password: '' });
        setMessage("Registration Successful! Redirecting...");
        setTimeout(() => window.location.href = "/userlogin", 2000);
      }
      setError('');
    } catch (error) {
      setError(error.response?.data || "Something went wrong");
      setMessage('');
    }
  };

  return (
    <div className="register-container">
      <div className="register-box">
        <h2 className="register-title">User Registration</h2>
        {message && <h4 className="success-message">{message}</h4>}
        {error && <h4 className="error-message">{error}</h4>}
        <form onSubmit={handleSubmit} className="register-form">
          {/* UI Only - First Name & Last Name */}
          <div className="input-row">
            <div className="input-group">
              <input type="text" placeholder="First Name" value={formData.fullname} onChange={handleChange} id="fullname" required />
            </div>
            <div className="input-group">
              <input type="text" placeholder="Last Name" required />
            </div>
          </div>

          {/* Email - Full Width */}
          <div className="input-group">
            <input type="email" id="email" value={formData.email} onChange={handleChange} placeholder="Enter Email" required />
          </div>

          {/* UI Only - Gender Dropdown */}
          <div className="input-group">
            <select required>
              <option value="">Select Gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>

          {/* UI Only - Phone Number */}
          <div className="input-group">
            <input type="tel" placeholder="Enter Phone Number" required />
          </div>

          {/* Password */}
          <div className="input-group">
            <input type="password" id="password" value={formData.password} onChange={handleChange} placeholder="Enter Password" required />
          </div>

          <button type="submit" className="register-button">Register</button>
        </form>
      </div>
    </div>
  );
}