export const MOCK_PATIENTS = [
  {
    id: "P-1001",
    name: "Eleanor Roosevelt",
    age: 68,
    ward: "Cardiology",
    bloodGroup: "O+",
    admissionDate: "2026-03-29",
    status: "Stable",
  },
  {
    id: "P-1002",
    name: "James Smith",
    age: 45,
    ward: "Neurology",
    bloodGroup: "A-",
    admissionDate: "2026-03-25",
    status: "Critical",
  },
  {
    id: "P-1003",
    name: "Maria Garcia",
    age: 32,
    ward: "Maternity",
    bloodGroup: "B+",
    admissionDate: "2026-03-31",
    status: "Stable",
  },
  {
    id: "P-1004",
    name: "Robert Chen",
    age: 55,
    ward: "Orthopedics",
    bloodGroup: "AB+",
    admissionDate: "2026-03-28",
    status: "Recovering",
  },
  {
    id: "P-1005",
    name: "Sarah Johnson",
    age: 27,
    ward: "Emergency",
    bloodGroup: "O-",
    admissionDate: "2026-03-31",
    status: "Under Observation",
  },
  {
    id: "P-1006",
    name: "Michael Chang",
    age: 42,
    ward: "Oncology",
    bloodGroup: "A+",
    admissionDate: "2026-03-20",
    status: "Stable",
  },
  {
    id: "P-1007",
    name: "Emily Clark",
    age: 19,
    ward: "Pediatrics",
    bloodGroup: "B-",
    admissionDate: "2026-04-01",
    status: "Critical",
  }
];

export const MOCK_REPORTS = [
  {
    id: "R-1001",
    patientId: "P-1001",
    patientName: "Eleanor Roosevelt",
    reportType: "Blood Test",
    fileName: "blood_panel.pdf",
    fileUrl: "#",
    uploadedAt: "2026-03-30T10:00:00.000Z"
  },
  {
    id: "R-1002",
    patientId: "P-1002",
    patientName: "James Smith",
    reportType: "MRI Scan",
    fileName: "mri_brain.pdf",
    fileUrl: "#",
    uploadedAt: "2026-03-26T14:30:00.000Z"
  },
  {
    id: "R-1003",
    patientId: "P-1005",
    patientName: "Sarah Johnson",
    reportType: "Discharge Summary",
    fileName: "discharge_summary.pdf",
    fileUrl: "#",
    uploadedAt: "2026-04-01T09:15:00.000Z"
  }
];

export const MOCK_VITALS = [
  {
    id: "V-1001",
    patientId: "P-1001",
    timestamp: "2026-04-06T08:00:00Z",
    heartRate: 72,
    oxygenLevel: 98,
    notes: "Feeling good"
  },
  {
    id: "V-1002",
    patientId: "P-1001",
    timestamp: "2026-04-06T20:00:00Z",
    heartRate: 75,
    oxygenLevel: 97,
    notes: "A bit tired"
  },
  {
    id: "V-1003",
    patientId: "P-1001",
    timestamp: "2026-04-07T08:00:00Z",
    heartRate: 71,
    oxygenLevel: 99,
    notes: "Slept well"
  },
  {
    id: "V-1004",
    patientId: "P-1002",
    timestamp: "2026-04-06T09:00:00Z",
    heartRate: 88,
    oxygenLevel: 94,
    notes: "Shortness of breath"
  },
  {
    id: "V-1005",
    patientId: "P-1002",
    timestamp: "2026-04-07T09:00:00Z",
    heartRate: 82,
    oxygenLevel: 95,
    notes: "Slightly better"
  }
];
