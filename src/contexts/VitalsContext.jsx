import { createContext, useContext, useState, useEffect } from "react";
import { MOCK_VITALS } from "../mockData";

const VitalsContext = createContext();

export function useVitals() {
  return useContext(VitalsContext);
}

export function VitalsProvider({ children }) {
  const [vitals, setVitals] = useState(() => {
    const saved = localStorage.getItem('helphub_vitals');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.length > 0) return parsed;
    }
    return MOCK_VITALS;
  });

  useEffect(() => {
    localStorage.setItem('helphub_vitals', JSON.stringify(vitals));
  }, [vitals]);

  const addVitals = (vitalRecord) => {
    setVitals(prev => [vitalRecord, ...prev]);
  };

  const getVitalsForPatient = (patientId) => {
    return vitals
      .filter(v => v.patientId === patientId)
      .sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
  };

  return (
    <VitalsContext.Provider value={{ vitals, addVitals, getVitalsForPatient }}>
      {children}
    </VitalsContext.Provider>
  );
}
