'use client';
import React, { useState } from 'react';
import './contact-form.scss';
import { MAHINDRA_NEW_CAR_IMAGE } from '../../../../../assets';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    mobilePrimary: '',
    mobileSecondary: '',
    email: '',
    pincode: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  return (
    <div className="contact-form-container">
      <div className="contact-form">
        <h2>Contact info</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="firstName"
            placeholder="First Name *"
            value={formData.firstName}
            onChange={handleChange}
          />
          <input
            type="text"
            name="mobilePrimary"
            placeholder="Mobile (Primary) *"
            value={formData.mobilePrimary}
            onChange={handleChange}
          />
          <input
            type="text"
            name="mobileSecondary"
            placeholder="Mobile (Secondary)"
            value={formData.mobileSecondary}
            onChange={handleChange}
          />
          <input
            type="email"
            name="email"
            placeholder="Email *"
            value={formData.email}
            onChange={handleChange}
          />
          <div className="pincode-input">
            <input
              type="text"
              name="pincode"
              placeholder="Pincode or Locate Me *"
              value={formData.pincode}
              onChange={handleChange}
            />
            <button type="button" className="locate-button">
              <i className="icon-location"></i>
            </button>
          </div>
          <button type="submit" className="continue-button">
            Continue <span className="arrow">→</span>
          </button>
        </form>
      </div>
      <div className="image-container">
        <img src={MAHINDRA_NEW_CAR_IMAGE} alt="Car" />
      </div>
      <div className="contact-banner">
        <span>CONTACT US AT +91 9876543210 TO DIRECTLY BOOK THE TEST DRIVE</span>
      </div>
    </div>
  );
};

export default ContactForm;