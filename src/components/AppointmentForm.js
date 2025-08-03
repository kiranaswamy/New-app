import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./AppointmentForm.css";

const AppointmentForm = ({ doctorName }) => {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    date: "",
    time: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="appointment-container">
      {submitted ? (
        <div className="confirmation">
          <p>Appointment booked with {doctorName}!</p>
          <Link to="/" className="home-link">Home</Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="appointment-form">
          <input
            name="name"
            placeholder="Your Name"
            onChange={handleChange}
            required
          />
          <input
            name="email"
            type="email"
            placeholder="Email"
            onChange={handleChange}
            required
          />
          <input
            name="date"
            type="date"
            onChange={handleChange}
            required
          />
          <input
            name="time"
            type="time"
            onChange={handleChange}
            required
          />
          <button type="submit">Book Appointment</button>
        </form>
      )}
    </div>
  );
};

export default AppointmentForm;
