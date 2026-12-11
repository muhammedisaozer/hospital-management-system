import { useEffect, useState } from 'react';
import ClinicsPage from './pages/ClinicsPage';
import DoctorsPage from './pages/DoctorsPage';
import PatientsPage from './pages/PatientsPage';
import RecordsPage from './pages/RecordsPage';
import MedicationsPage from './pages/MedicationsPage';

import { API } from './config';

function App() {
  const [tab, setTab] = useState('clinics');
  const [clinics, setClinics] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [medications, setMedications] = useState([]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function loadData() {
    try {
      const clinicRes = await fetch(API + '/clinics');
      setClinics(await clinicRes.json());

      const doctorRes = await fetch(API + '/doctors');
      setDoctors(await doctorRes.json());

      const patientRes = await fetch(API + '/patients');
      setPatients(await patientRes.json());

      const medicationRes = await fetch(API + '/medications');
      setMedications(await medicationRes.json());

      setError('');
    } catch {
      setError('Cannot reach the backend at http://localhost:8080. Is the Spring Boot app running?');
    }
  }

  useEffect(() => {
    loadData();
  }, []);

  function showMessage(text) {
    setMessage(text);
    setTimeout(() => setMessage(''), 3000);
  }

  const isErrorMessage =
    message.includes('not found') ||
    message.includes('already') ||
    message.includes('has ') ||
    message.includes('does not');

  const recordCount = patients.filter((p) => p.medicalRecord != null).length;

  return (
    <div>
      <header className="header">
        <div className="header-inner">
          <div>
            <h1>City Hospital</h1>
            <p>Clinic, Doctor, Patient &amp; Medication Management</p>
          </div>
          <div className="stats">
            <div className="stat"><strong>{clinics.length}</strong><span>Clinics</span></div>
            <div className="stat"><strong>{doctors.length}</strong><span>Doctors</span></div>
            <div className="stat"><strong>{patients.length}</strong><span>Patients</span></div>
            <div className="stat"><strong>{recordCount}</strong><span>Records</span></div>
            <div className="stat"><strong>{medications.length}</strong><span>Medications</span></div>
          </div>
        </div>
      </header>

      <main className="container">
        <nav className="tabs">
          <button className={tab === 'clinics' ? 'tab active' : 'tab'} onClick={() => setTab('clinics')}>Clinics</button>
          <button className={tab === 'doctors' ? 'tab active' : 'tab'} onClick={() => setTab('doctors')}>Doctors</button>
          <button className={tab === 'patients' ? 'tab active' : 'tab'} onClick={() => setTab('patients')}>Patients</button>
          <button className={tab === 'records' ? 'tab active' : 'tab'} onClick={() => setTab('records')}>Medical Records</button>
          <button className={tab === 'medications' ? 'tab active' : 'tab'} onClick={() => setTab('medications')}>Medications</button>
        </nav>

        {error && <div className="alert error">{error}</div>}
        {message && <div className={isErrorMessage ? 'alert error' : 'alert success'}>{message}</div>}

        {tab === 'clinics' && <ClinicsPage clinics={clinics} loadData={loadData} showMessage={showMessage} />}
        {tab === 'doctors' && <DoctorsPage doctors={doctors} clinics={clinics} loadData={loadData} showMessage={showMessage} />}
        {tab === 'patients' && <PatientsPage patients={patients} doctors={doctors} loadData={loadData} showMessage={showMessage} />}
        {tab === 'records' && <RecordsPage patients={patients} loadData={loadData} showMessage={showMessage} />}
        {tab === 'medications' && <MedicationsPage medications={medications} patients={patients} loadData={loadData} showMessage={showMessage} />}
      </main>
    </div>
  );
}

export default App;
