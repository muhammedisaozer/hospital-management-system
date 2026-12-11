import { useState } from 'react';
import { API } from '../config';

function PatientsPage({ patients, doctors, loadData, showMessage }) {
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [phone, setPhone] = useState('');
  const [doctorId, setDoctorId] = useState('');
  const [editingPatient, setEditingPatient] = useState(null);
  const [search, setSearch] = useState('');

  function clearForm() {
    setName('');
    setSurname('');
    setPhone('');
    setDoctorId('');
    setEditingPatient(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const patient = { name: name, surname: surname, phone: phone };

    if (editingPatient == null) {
      const res = await fetch(API + '/patients/doctor/' + doctorId, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patient),
      });
      showMessage(await res.text());
    } else {
      const res = await fetch(API + '/patients/' + editingPatient.id, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(patient),
      });
      showMessage(await res.text());

      if (String(editingPatient.doctor.id) !== String(doctorId)) {
        const assignRes = await fetch(API + '/patients/' + editingPatient.id + '/doctor/' + doctorId, { method: 'PUT' });
        showMessage(await assignRes.text());
      }
    }
    clearForm();
    loadData();
  }

  function handleEdit(patient) {
    setEditingPatient(patient);
    setName(patient.name);
    setSurname(patient.surname);
    setPhone(patient.phone || '');
    setDoctorId(patient.doctor.id);
  }

  async function handleDelete(id) {
    const res = await fetch(API + '/patients/' + id, { method: 'DELETE' });
    showMessage(await res.text());
    loadData();
  }

  const filteredPatients = patients.filter((p) =>
    (p.name + ' ' + p.surname).toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="grid">
      <form className="card" onSubmit={handleSubmit}>
        <h2>{editingPatient ? 'Edit Patient #' + editingPatient.id : 'Register New Patient'}</h2>
        <label>First Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} required />
        <label>Last Name</label>
        <input value={surname} onChange={(e) => setSurname(e.target.value)} required />
        <label>Phone</label>
        <input value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="05xx xxx xx xx" />
        <label>Doctor</label>
        <select value={doctorId} onChange={(e) => setDoctorId(e.target.value)} required>
          <option value="">-- Select doctor --</option>
          {doctors.map((d) => (
            <option key={d.id} value={d.id}>Dr. {d.name} {d.surname} ({d.specialty})</option>
          ))}
        </select>
        <button className="btn primary">{editingPatient ? 'Update Patient' : 'Save Patient'}</button>
        {editingPatient && <button type="button" className="btn ghost" onClick={clearForm}>Cancel</button>}
      </form>

      <div className="card">
        <div className="card-head">
          <h2>Patients</h2>
          <input className="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name..." />
        </div>
        <table>
          <thead>
            <tr><th>ID</th><th>Patient</th><th>Phone</th><th>Doctor</th><th>Record</th><th>Medications</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {filteredPatients.map((patient) => (
              <tr key={patient.id}>
                <td>{patient.id}</td>
                <td>{patient.name} {patient.surname}</td>
                <td>{patient.phone}</td>
                <td>Dr. {patient.doctor.name} {patient.doctor.surname}</td>
                <td>
                  {patient.medicalRecord
                    ? <span className="badge ok">{patient.medicalRecord.bloodType}</span>
                    : <span className="muted">none</span>}
                </td>
                <td>
                  {patient.medications.length === 0 && <span className="muted">none</span>}
                  {patient.medications.map((m) => (
                    <span key={m.id} className="chip">{m.name}</span>
                  ))}
                </td>
                <td className="actions">
                  <button className="btn small" onClick={() => handleEdit(patient)}>Edit</button>
                  <button className="btn small danger" onClick={() => handleDelete(patient.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredPatients.length === 0 && <p className="muted">No patients found.</p>}
      </div>
    </div>
  );
}

export default PatientsPage;
