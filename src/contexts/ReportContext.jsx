import { createContext, useContext, useState, useEffect } from "react";
import { MOCK_REPORTS } from "../mockData";

const ReportContext = createContext();

export function useReports() {
  return useContext(ReportContext);
}

export function ReportProvider({ children }) {
  const [reports, setReports] = useState(() => {
    const saved = localStorage.getItem('helphub_reports');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.length > 0) return parsed;
    }
    return MOCK_REPORTS;
  });
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    localStorage.setItem('helphub_reports', JSON.stringify(reports));
  }, [reports]);

  const addReport = (report) => {
    setReports(prev => [report, ...prev]);
    setUnreadCount(prev => prev + 1);
  };

  const clearUnread = () => {
    setUnreadCount(0);
  };

  const deleteReport = (id) => {
    setReports(prev => prev.filter(r => r.id !== id));
  };

  return (
    <ReportContext.Provider value={{ reports, unreadCount, addReport, deleteReport, clearUnread }}>
      {children}
    </ReportContext.Provider>
  );
}
