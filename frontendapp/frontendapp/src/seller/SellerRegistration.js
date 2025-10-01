import React, { useState } from 'react';
import axios from 'axios';
import './SellerRegister.css'

export default function SellerRegistration() {
  const [formData, setFormData] = useState({
    fullname: '',
    gender: '',
    email: '',
    companyname: '',
    password: '',
    location: '',
    contact: ''
  });

  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post('http://localhost:2024/insertseller', formData);
      if (response.status === 200) {
        setFormData({
          fullname: '',
          gender: '',
          email: '',
          companyname: '',
          password: '',
          location: '',
          contact: ''
        });
      }
      setMessage(response.data);
      setError('');
    } catch (error) {
      setError(error.response.data);
      setMessage('');
    }
  };

  return (
  <div className='Register-container'>
       <div className='mainbox'>
      <h3 align="center"><u>Seller Registration</u></h3>
      {message ? <h4 className="success-message">{message}</h4> : <h4 className="error-message">{error}</h4>}

      <form onSubmit={handleSubmit}>
        <div className='txt_field'>
          <input placeholder='Enter Full Name' type="text" id="fullname" value={formData.fullname} onChange={handleChange} required />
        </div>
        <div className='txt_field'>
          <select id="gender" value={formData.gender} onChange={handleChange} required>
            <option value="">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>
        <div className='txt_field'>
          <input placeholder='Enter Email' type="email" id="email" value={formData.email} onChange={handleChange} required />
        </div>
        <div className='txt_field'>
          <input placeholder='Enter Company Name' type="text" id="companyname" value={formData.companyname} onChange={handleChange} required />
        </div>
        <div className='txt_field'>
          <input placeholder='Contact Number' type="number" id="contact" value={formData.contact} onChange={handleChange} required />
        </div>
        <div className='txt_field'>
          <input placeholder='Enter Location' type="text" id="location" value={formData.location} onChange={handleChange} required />
        </div>
        <div className='txt_field'>
          <input placeholder='Enter Password' type="password" id="password" value={formData.password} onChange={handleChange} required />
        </div>
        <button type="submit" className="button">Request to Admin</button>
      </form>
    </div>
  </div>
   
    
  );
}