import React from "react";
import DoctorList from "../components/DoctorList";
import "./Home.css";

const Home = () => (
  <div className="container">
    <h1 className="heading">Find a Doctor</h1>
    <DoctorList />
  </div>
);

export default Home;
