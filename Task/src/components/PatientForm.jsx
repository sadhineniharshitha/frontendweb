import React, { useState } from "react";
import { addPatient } from "../api";
import axios from "axios";

function PatientForm({ onPatientAdded }) {
  const [name, setName] = useState("");
  const [treatment, setTreatment] = useState("");
  const [totalBill, setTotalBill] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    const response = await addPatient({ name, treatment, total_bill: totalBill });
    alert("Final Bill: " + response.data.final_bill + "\nInvoice saved at: " + response.data.invoice_path);
    onPatientAdded();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Name" value={name} onChange={(e) => setName(e.target.value)} />
      <input placeholder="Treatment" value={treatment} onChange={(e) => setTreatment(e.target.value)} />
      <input placeholder="Total Bill" value={totalBill} onChange={(e) => setTotalBill(e.target.value)} />
      <button type="submit">Add Patient</button>
    </form>
  );
}

export default PatientForm;