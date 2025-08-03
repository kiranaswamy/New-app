import React from "react";
import { Link } from "react-router-dom";
import "./DoctorCard.css";

const DoctorCard = ({ doctor }) => {
  return (
    <div className="doctor-card">
      <img src={doctor.image} alt={doctor.name} />
      <h3>{doctor.name}</h3>
      <p>{doctor.specialization}</p>
      <p className={doctor.isAvailable ? "available" : "unavailable"}>
        {doctor.isAvailable ? "Available" : "Unavailable"}
      </p>
      <Link to={`/doctor/${doctor.id}`}>View Profile</Link>
    </div>
  );
};

export default DoctorCard;
