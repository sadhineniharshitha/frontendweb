import React, { useEffect, useState } from "react";
import axios from "axios";

function PatientList({ refreshTrigger }) {
  const [patients, setPatients] = useState([]);

  useEffect(() => {
    axios.get("http://127.0.0.1:5000/patients")
      .then((response) => setPatients(response.data))
      .catch((error) => console.error(error));
  }, [refreshTrigger]);

  return (
    <div>
      <h2>Patients</h2>
      <table border="1" style={{ width: "100%", textAlign: "left" }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>Treatment</th>
            <th>Total Bill</th>
            <th>Final Bill</th>
            <th>Invoice</th>
          </tr>
        </thead>
        <tbody>
          {patients.length === 0 ? (
            <tr>
              <td colSpan="5">No patients yet</td>
            </tr>
          ) : (
            patients.map((p) => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.treatment}</td>
                <td>{p.total_bill}</td>
                <td>{p.final_bill}</td>
                <td>
                  <a
                    href={`http://127.0.0.1:5000/download_invoice/${p.id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Download
                  </a>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default PatientList;