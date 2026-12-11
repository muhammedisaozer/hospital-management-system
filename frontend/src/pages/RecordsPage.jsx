import { useState } from 'react';
import { API } from '../config';

function RecordsPage({ patients, loadData, showMessage }) {
  const [patientId, setPatientId] = useState('');
  const [bloodType, setBloodType] = useState('');
  const [diagnosis, setDiagnosis] = useState('');
  const [notes, setNotes] = useState('');
  const [editingId, setEditingId] = useState(null);

  const bloodTypes = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', '0+', '0-'];
  const patientsWithRecord = patients.filter((p) => p.medicalRecord != null);
  const patientsWithoutRecord = patients.filter((p) => p.medicalRecord == null);

  function clearForm() {
    setPatientId('');
    setBloodType('');
    setDiagnosis('');
    setNotes('');
    setEditingId(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const record = { bloodType: bloodType, diagnosis: diagnosis, notes: notes };

    let url = API + '/records/patient/' + patientId;
    let method = 'POST';
    if (editingId != null) {
      url = API + '/records/' + editingId;
      method = 'PUT';
    }

    const res = await fetch(url, {
      method: method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(record),
    });
    showMessage(await res.text());
    clearForm();
    loadData();
  }

  function handleEdit(record) {
    setEditingId(record.id);
    setBloodType(record.bloodType);
    setDiagnosis(record.diagnosis);
    setNotes(record.notes || '');
  }

  async function handleDelete(id) {
    const res = await fetch(API + '/records/' + id, { method: 'DELETE' });
    showMessage(await res.text());
    loadData();
  }

  return (
    <div className="grid">
      <form className="card" onSubmit={handleSubmit}>
        <h2>{editingId ? 'Edit Record #' + editingId : 'Create Medical Record'}</h2>
        {editingId == null && (
          <>
            <label>Patient (without a record)</label>
            <select value={patientId} onChange={(e) => setPatientId(e.target.value)} required>
              <option value="">-- Select patient --</option>
              {patientsWithoutRecord.map((p) => (
                <option key={p.id} value={p.id}>{p.name} {p.surname}</option>
              ))}
            </select>
          </>
        )}
        <label>Blood Type</label>
        <select value={bloodType} onChange={(e) => setBloodType(e.target.value)} required>
          <option value="">-- Select --</option>
          {bloodTypes.map((b) => (
            <option key={b} value={b}>{b}</option>
          ))}
        </select>
        <label>Diagnosis</label>
        <input value={diagnosis} onChange={(e) => setDiagnosis(e.target.value)} required />
        <label>Notes</label>
        <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows="3" />
        <button className="btn primary">{editingId ? 'Update Record' : 'Save Record'}</button>
        {editingId && <button type="button" className="btn ghost" onClick={clearForm}>Cancel</button>}
      </form>

      <div className="card">
        <h2>Medical Records <small>(patient ↔ record, one-to-one)</small></h2>
        <table>
          <thead>
            <tr><th>ID</th><th>Patient</th><th>Blood</th><th>Diagnosis</th><th>Notes</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {patientsWithRecord.map((patient) => (
              <tr key={patient.medicalRecord.id}>
                <td>{patient.medicalRecord.id}</td>
                <td>{patient.name} {patient.surname}</td>
                <td><span className="badge ok">{patient.medicalRecord.bloodType}</span></td>
                <td>{patient.medicalRecord.diagnosis}</td>
                <td>{patient.medicalRecord.notes}</td>
                <td className="actions">
                  <button className="btn small" onClick={() => handleEdit(patient.medicalRecord)}>Edit</button>
                  <button className="btn small danger" onClick={() => handleDelete(patient.medicalRecord.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {patientsWithRecord.length === 0 && <p className="muted">No medical records yet.</p>}
      </div>
    </div>
  );
}

export default RecordsPage;
