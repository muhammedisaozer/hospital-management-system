# City Hospital Management System – Project 2 (Spring Boot + React)

Advanced Programming – Project 2. Builds on Project 1 (hospital polyclinic quiz project).

## Entities & relationships
- **One-to-many (3-entity chain):** `Clinic → Doctor → Patient`
- **One-to-one:** `Patient ↔ MedicalRecord`
- **Many-to-many (new):** `Patient ↔ Medication` (join table `patient_medication`)

## 1) Backend (Spring Boot, port 8080)
1. Start MySQL and write your MySQL username/password in `src/main/resources/application.properties`
   (database `hospital_db` is created automatically).
2. Eclipse: **File → Import → Maven → Existing Maven Projects**, then run `HospitalApplication.java`.
   Or from the command line: `mvn spring-boot:run`

## 2) Frontend (React)
The built React app is already inside `src/main/resources/static`, so after starting the backend
just open **http://localhost:8080**.

To work on the React code (optional, needs Node.js):
```
cd frontend
npm install
npm run dev      # development server on http://localhost:5173
npm run build    # rebuilds the app into src/main/resources/static
```

## Package structure
```
com.example.hospital
├── HospitalApplication.java
├── Config       (WebConfig – CORS for the React app)
├── Controller   (Clinic, Doctor, Patient, MedicalRecord, Medication)
├── Service      (Clinic, Doctor, Patient, MedicalRecord, Medication)
├── Repository   (Clinic, Doctor, Patient, MedicalRecord, Medication)
└── Entity       (Clinic, Doctor, Patient, MedicalRecord, Medication)
frontend/src
├── config.js, App.jsx, main.jsx, index.css
└── pages/ (ClinicsPage, DoctorsPage, PatientsPage, RecordsPage, MedicationsPage)
```

## Documentation
`docs/Hospital_Project2_Documentation.pdf`
