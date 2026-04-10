# HelpHub - Hospital Management System

HelpHub is a modern, responsive web application designed for hospital staff and patients. It streamlines patient management, vital tracking, and secure medical report handling through dedicated portals and intuitive UI.

## Features

- **Role-Based Access Control (RBAC):** Distinct dashboards and access limits for separate roles including `Admin`, `Doctor`, `Nurse`, and `Patient`.
- **Patient Portal:** A dedicated interface where patients can securely view their medical records and manually log vitals like Heart Rate and O2 levels. Patients can also upload new medical reports to their own profile seamlessly.
- **Staff Dashboard:** An administrative overview allowing doctors and admins to admit, discharge, and monitor patients seamlessly. 
- **Centralized Reports & File Storage:** Upload patient records (like X-Rays, Blood Tests) that are stored externally using Cloudinary.
- **AI-Powered Search:** An integration with Google Gemini AI allows doctors to converse with or semantically search through the repository of patient reports.
- **Real-time Notifications:** In-app badge notifications promptly alert doctors and staff whenever a new report is made available by a patient or another staff member.

## Tech Stack

- **Frontend Environment:** React + Vite
- **Global State Management:** React Context API & `localStorage`
- **File Uploads & Storage:** Cloudinary integration for handling high-resolution medical files securely.
- **AI Integration:** Google Generative AI (Gemini Flash/Pro models)

## Getting Started

### 1. Installation
Clone the repository and install dependencies:
```bash
npm install
```

### 2. Environment Configuration
Create a `.env` or `.env.local` file at the root of the project with your service keys. You will need to populate the following references:

```env
# Firebase Configuration
VITE_FIREBASE_API_KEY="your_api_key"
VITE_FIREBASE_AUTH_DOMAIN="your_project.firebaseapp.com"
VITE_FIREBASE_PROJECT_ID="your_project_id"
VITE_FIREBASE_STORAGE_BUCKET="your_project.firebasestorage.app"
VITE_FIREBASE_MESSAGING_SENDER_ID="your_sender_id"
VITE_FIREBASE_APP_ID="your_app_id"
VITE_FIREBASE_MEASUREMENT_ID="your_measurement_id"

# Cloudinary Configuration
VITE_CLOUDINARY_CLOUD_NAME="your_cloud_name"
VITE_CLOUDINARY_UPLOAD_PRESET="your_upload_preset"

# Google Gemini Configuration
VITE_GEMINI_API_KEY="your_gemini_api_key"
```

### 3. Running the App
Initiate the Vite dev server to view the app on localhost:
```bash
npm run dev
```

## Disclaimer
This project uses mock data integrated seamlessly into Context APIs for testing and demonstration purposes to preserve zero-cost local iteration. Production deployment would involve connecting the provided Firebase credentials to real databases and Auth workflows.
