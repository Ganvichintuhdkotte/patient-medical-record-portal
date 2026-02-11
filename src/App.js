import { useState } from "react";
import "./App.css";

function App() {
  const [records, setRecords] = useState([
    {
      date: "10 Jan 2025",
      hospital: "City Hospital",
      type: "Blood Test",
      source: "JSON",
      consent: true
    },
    {
      date: "22 Feb 2025",
      hospital: "Apollo Clinic",
      type: "X-Ray",
      source: "XML",
      consent: false
    },
    {
      date: "05 Mar 2025",
      hospital: "Narayana Health",
      type: "MRI Scan",
      source: "CSV",
      consent: true
    }
  ]);

  const [emergency, setEmergency] = useState(false);

  // Toggle consent
  function toggleConsent(index) {
    const updated = [...records];
    updated[index].consent = !updated[index].consent;
    setRecords(updated);
  }

  // Emergency access
  function triggerEmergency() {
    setEmergency(true);

    setTimeout(() => {
      setEmergency(false);
      alert("Emergency access expired");
    }, 5000);
  }

  return (
    <div className="container">
      <h1>🩺 Patient Medical Record Portal</h1>
      <p className="subtitle">
        All records are encrypted. You have full ownership and control.
      </p>

      <h2>📜 Medical History Timeline</h2>

      {records.map((record, index) => (
        <div key={index} className="card">
          <p><b>Date:</b> {record.date}</p>
          <p><b>Hospital:</b> {record.hospital}</p>
          <p><b>Record Type:</b> {record.type}</p>

          <p>🔒 Encrypted Data</p>
          <p className="source">
            Unified View (Original format: {record.source})
          </p>

          <p>
            Consent:
            <button
              className={record.consent ? "granted" : "revoked"}
              onClick={() => toggleConsent(index)}
            >
              {record.consent ? "Granted" : "Revoked"}
            </button>
          </p>
        </div>
      ))}

      <h2>🚨 Emergency Access</h2>
      <button className="emergency-btn" onClick={triggerEmergency}>
        Enable Emergency Access
      </button>

      {emergency && (
        <div className="emergency-box">
          ✅ Biometric Verified <br />
          ⏳ Emergency access active for 5 seconds
        </div>
      )}
    </div>
  );
}

export default App;

