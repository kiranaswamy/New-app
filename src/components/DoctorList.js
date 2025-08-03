import React, { useState } from "react";
import { doctors } from "../data/doctors";
import DoctorCard from "./doctorCard";
import "./DoctorList.css";

const DoctorList = () => {
  const [search, setSearch] = useState("");

  const filteredDoctors = doctors.filter((doc) =>
    doc.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="doctor-list-wrapper">
      <input
        type="text"
        placeholder="Search doctor"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-box"
      />

      {filteredDoctors.length === 0 ? (
        <div className="not-found-container">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2748/2748558.png"
            alt="No doctors found"
            className="not-found-image"
          />
          <p className="not-found-message">No doctors found for "{search}"</p>
        </div>
      ) : (
        <div className="doctor-list">
          {filteredDoctors.map((doc) => (
            <DoctorCard key={doc.id} doctor={doc} />
          ))}
        </div>
      )}
    </div>
  );
};

export default DoctorList;
