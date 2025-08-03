import React from "react";
import { useParams } from "react-router-dom";
import { doctors } from "../data/doctors";
import AppointmentForm from "./AppointmentForm";
import "./DoctorProfile.css";

const DoctorProfile = () => {
  const { id } = useParams();
  const doctor = doctors.find((d) => d.id === Number(id));

  if (!doctor) return <p>Doctor not found</p>;

  return (
  <div className="profile-page">
    <div className="doctor-profile">
      <img src={doctor.image} alt={doctor.name} />
      <h2>{doctor.name}</h2>
      <p>{doctor.specialization}</p>
      <p>Status: {doctor.isAvailable ? "Available" : "Unavailable"}</p>
      <h3>Book Appointment</h3>
      <AppointmentForm doctorName={doctor.name} />
    </div>
  </div>
);
};

export default DoctorProfile;
