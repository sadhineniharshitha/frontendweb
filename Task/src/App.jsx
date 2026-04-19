import React, { useState } from "react";
import PatientForm from "./components/PatientForm.jsx";
import PatientList from "./components/PatientList.jsx";

function App() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handlePatientAdded = () => {
    // bump the trigger so PatientList re-fetches
    setRefreshTrigger((prev) => prev + 1);
  };

  return (
    <div>
      <h1>Hospital Management System</h1>
      <PatientForm onPatientAdded={handlePatientAdded} />
      <PatientList refreshTrigger={refreshTrigger} />
    </div>
  );
}

export default App;