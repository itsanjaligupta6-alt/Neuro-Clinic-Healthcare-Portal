import React, { useState, useEffect } from "react";
import "./AppointmentPopup.css";
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";

function AppointmentPopup() {
  const [show, setShow] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [patientName, setPatientName] = useState("");
  const [guardianName, setGuardianName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [appointmentDate, setAppointmentDate] = useState("");
  const [reason, setReason] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setShow(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addDoc(collection(db, "appointments"), {
        patientName,
        guardianName,
        age,
        gender,
        phoneNumber,
        appointmentDate,
        reason,
        createdAt: new Date(),
      });

      setSubmitted(true);

      setPatientName("");
      setGuardianName("");
      setAge("");
      setGender("");
      setPhoneNumber("");
      setAppointmentDate("");
      setReason("");

      setTimeout(() => {
        setShow(false);
        setSubmitted(false);
      }, 2500);
    } catch (error) {
      console.error("Error saving appointment:", error);
      alert("Failed to book appointment. Please try again.");
    }
  };

  if (!show) return null;

  return (
    <div className="popup-overlay">
      <div className="popup-card">
        <button
          className="close-btn"
          onClick={() => setShow(false)}
        >
          ×
        </button>

        {!submitted ? (
          <>
            <h2>📅 Book an Appointment</h2>

            <p className="popup-text">
              Fill in your details and our team will contact you shortly.
            </p>

            <form onSubmit={handleSubmit}>

              <input
                type="text"
                placeholder="Patient Name"
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                required
              />

              <input
                type="text"
                placeholder="Parent / Guardian Name"
                value={guardianName}
                onChange={(e) => setGuardianName(e.target.value)}
                required
              />

              <input
                type="number"
                placeholder="Age"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                required
              />

              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                required
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>

              <input
                type="tel"
                placeholder="Phone Number"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                required
              />

              <input
                type="date"
                value={appointmentDate}
                onChange={(e) => setAppointmentDate(e.target.value)}
              />

              <textarea
                placeholder="Reason for Visit"
                rows="3"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
              ></textarea>

              <button
                className="submit-btn"
                type="submit"
              >
                Book Appointment
              </button>

            </form>

            <p className="popup-note">
              ✔ We will contact you within 15–30 minutes.
            </p>
          </>
        ) : (
          <div className="success-message">
            <h2>✅ Appointment Request Sent!</h2>

            <p>
              Thank you for choosing
              <br />
              <strong>Shankar Child Neuro Centre</strong>.
            </p>

            <p>Our team will contact you shortly.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default AppointmentPopup;