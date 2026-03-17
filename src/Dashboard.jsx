import React, { useEffect, useRef } from "react";
import Chart from "chart.js/auto";

import SearCh from './assets/search_24.svg';
import ExPand from "./assets/expand_m24.svg";
import ResPira from "./assets/respiratory rate.svg";
import TemPera from "./assets/temperature.svg";
import HeartBPM from "./assets/HeartBPM.svg";
import BirthIcon from "./assets/BirthIcon.svg";
import FemaleIcon from "./assets/FemaleIcon.svg";
import PhoneIcon from "./assets/PhoneIcon.svg";
import InsuRance from "./assets/InsuranceIcon.svg"

const Dashboard = ({ patient }) => {
  const chartRef = useRef(null);

  if (!patient) return <div>Loading...</div>;

  const recent = patient.diagnosis_history[0];
  const lastSix = patient.diagnosis_history.slice(0, 6).reverse();

  useEffect(() => {
    const labels = lastSix.map(d => `${d.month} ${d.year}`);
    const systolic = lastSix.map(d => d.blood_pressure.systolic.value);
    const diastolic = lastSix.map(d => d.blood_pressure.diastolic.value);

    const chart = new Chart(chartRef.current, {
      type: "line",
      data: {
        labels,
        datasets: [
          {
            label: "Systolic",
            data: systolic,
            borderColor: "#e83e8c",
            tension: 0.4
          },
          {
            label: "Diastolic",
            data: diastolic,
            borderColor: "#5c63ff",
            tension: 0.4
          }
        ]
      },
      options: {
        plugins: { legend: { display: false } }
      }
    });

    return () => chart.destroy();
  }, [patient]);

  return (
    <div className="dashboard">

      {/* LEFT SIDEBAR */}
      <aside className="sidebar">
        <div className="sidebar-header">
          <h2>Patients</h2>
          <img src={SearCh} alt="Search" className="search" />
        </div>

        <ul id="patientList">
          <li className="patient-item active">
            <div className="patient-info">
              <img src={patient.profile_picture} alt={patient.name} />
              <div className="patient-details">
                <span>{patient.name}</span>
                <span>{patient.gender}, {patient.age}</span>
              </div>
            </div>
            <div className="patient-options">⋯</div>
          </li>
        </ul>
      </aside>

      {/* MIDDLE SECTION */}
      <div className="diagnosis-card">
        <h2>Diagnosis History</h2>

        {/* BLOOD PRESSURE SECTION */}
        <div className="bp-section">
          <div className="bp-header">
            <h3>Blood Pressure</h3>
            <div className="dropdown">
              Last 6 months
              <img src={ExPand} alt="Dropdown" width="12" />
            </div>
          </div>

          <div className="bp-main">
            <div className="chart-container">
              <canvas ref={chartRef}></canvas>
            </div>

            <div className="bp-stats">
              {/* SYSTOLIC */}
              <p>
                <span>
                  <span className="dot systolic-dot"></span>
                  Systolic
                </span>
                <strong>{recent.blood_pressure.systolic.value}</strong>
              </p>
              <p className="subtext">{recent.blood_pressure.systolic.levels}</p>

              <div className="divider"></div>

              {/* DIASTOLIC */}
              <p>
                <span>
                  <span className="dot diastolic-dot"></span>
                  Diastolic
                </span>
                <strong>{recent.blood_pressure.diastolic.value}</strong>
              </p>
              <p className="subtext">{recent.blood_pressure.diastolic.levels}</p>
            </div>
          </div>
        </div>

        {/* VITAL SIGNS */}
        <div className="vitals">
          {/* Respiratory */}
          <div className="vital-card">
            <img src={ResPira} alt="Respiratory" className="vital-icon" />
            <p className="vital-title">Respiratory Rate</p>
            <h3>{recent.respiratory_rate.value} bpm</h3>
            <div className="vital-status">
              <span>{recent.respiratory_rate.levels}</span>
            </div>
          </div>

          {/* Temperature */}
          <div className="vital-card">
            <img src={TemPera} alt="Temperature" className="vital-icon" />
            <p className="vital-title">Temperature</p>
            <h3>{recent.temperature.value} °F</h3>
            <div className="vital-status">
              <span>{recent.temperature.levels}</span>
            </div>
          </div>

          {/* Heart Rate */}
          <div className="vital-card">
            <img src={HeartBPM} alt="Heart Rate" className="vital-icon" />
            <p className="vital-title">Heart Rate</p>
            <h3>{recent.heart_rate.value} bpm</h3>
            <div className="vital-status">
              <img src={ExPand} alt="Status Icon" className="dropdown-icon" />
              <span>{recent.heart_rate.levels}</span>
            </div>
          </div>
        </div>

        {/* DIAGNOSTIC LIST */}
        <div className="diagnostic-list">
          <h3>Diagnostic List</h3>
          <div className="diagnostic-table">
            <table>
              <thead>
                <tr>
                  <th>Problem/Diagnosis</th>
                  <th>Description</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {patient.diagnosis_history.map((item, index) => (
                  <tr key={index}>
                    <td>{item.diagnosis}</td>
                    <td>{item.description}</td>
                    <td>{item.status}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* RIGHT PROFILE SIDEBAR */}
      <aside className="profile">
        <img className="avatar" src={patient.profile_picture} alt="Profile" />
        <h2>{patient.name}</h2>

        {/* PROFILE INFO */}
        <ul className="profile-info">
          <li><img src={BirthIcon} /><strong>Date of Birth:</strong> {patient.date_of_birth}</li>
          <li><img src={FemaleIcon} /><strong>Gender:</strong> {patient.gender}</li>
          <li><img src={FemaleIcon} /><strong>Age:</strong> {patient.age}</li>
          <li><img src={PhoneIcon} /><strong>Phone:</strong> {patient.phone_number}</li>
          <li><img src={InsuRance} /><strong>insurance:</strong> {patient.insurance_type}</li>
        </ul>

        <button className="show-btn">Show All Information</button>

        {/* LAB RESULTS */}
        <div className="lab-results-card">
          <h3>Lab Results</h3>
          <ul className="lab-list">
            {recent.lab_results && recent.lab_results.length > 0 ? (
              recent.lab_results.map((lab, index) => <li key={index}>{lab.test_name}</li>)
            ) : (
              <li>No lab results available</li>
            )}
          </ul>
        </div>
      </aside>

    </div>
  );
};

export default Dashboard;
