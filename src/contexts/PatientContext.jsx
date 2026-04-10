import { createContext, useContext, useState, useEffect } from "react";
import { MOCK_PATIENTS } from "../mockData";

const PatientContext = createContext();

export function usePatients() {
  return useContext(PatientContext);
}

export function PatientProvider({ children }) {
  const [patients, setPatients] = useState(() => {
    const saved = localStorage.getItem('helphub_patients');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.length > 0) return parsed;
    }
    return MOCK_PATIENTS;
  });

  useEffect(() => {
    localStorage.setItem('helphub_patients', JSON.stringify(patients));
  }, [patients]);

  const addPatient = (patient) => {
    setPatients(prev => [patient, ...prev]);
  };

  const deletePatient = (id) => {
    setPatients(prev => prev.filter(p => p.id !== id));
  };

  return (
    <PatientContext.Provider value={{ patients, addPatient, deletePatient }}>
      {children}
    </PatientContext.Provider>
  );
}
