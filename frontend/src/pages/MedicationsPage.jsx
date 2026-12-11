import { useState } from 'react';
import { API } from '../config';

function MedicationsPage({ medications, patients, loadData, showMessage }) {
  const [name, setName] = useState('');
  const [dosage, setDosage] = useState('');
  const [manufacturer, setManufacturer] = useState('');
  const [editingId, setEditingId] = useState(null);

  const [selectedPatientId, setSelectedPatientId] = useState('');
  const [selectedMedicationId, setSelectedMedicationId] = useState('');

  function clearForm() {
    setName('');
    setDosage('');
    setManufacturer('');
    setEditingId(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const medication = { name: name, dosage: dosage, manufacturer: manufacturer };

    let url = API + '/medications';
    let method = 'POST';
    if (editingId != null) {
      url = API + '/medications/' + editingId;
      method = 'PUT';
    }

    const res = await fetch(url, {
      method: method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(medication),
    });
    showMessage(await res.text());
    clearForm();
    loadData();
  }

  function handleEdit(medication) {
    setEditingId(medication.id);
    setName(medication.name);
    setDosage(medication.dosage);
    setManufacturer(medication.manufacturer || '');
  }

  async function handleDelete(id) {
    const res = await fetch(API + '/medications/' + id, { method: 'DELETE' });
    showMessage(await res.text());
    loadData();
  }

  async function handlePrescribe(e) {
    e.preventDefault();
    const res = await fetch(API + '/medications/' + selectedMedicationId + '/patient/' + selectedPatientId, { method: 'POST' });
    showMessage(await res.text());
    loadData();
  }

  async function handleRemove(medicationId, patientId) {
    const res = await fetch(API + '/medications/' + medicationId + '/patient/' + patientId, { method: 'DELETE' });
    showMessage(await res.text());
    loadData();
  }

  function getPatientsUsing(medicationId) {
    return patients.filter((p) => p.medications.some((m) => m.id === medicationId));
  }

  return (
    <>
      <div className="grid">
        <form className="card" onSubmit={handleSubmit}>
          <h2>{editingId ? 'Edit Medication #' + editingId : 'Add New Medication'}</h2>
          <label>Medication Name</label>
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Aspirin" required />
          <label>Dosage</label>
          <input value={dosage} onChange={(e) => setDosage(e.target.value)} placeholder="e.g. 100 mg, once a day" required />
          <label>Manufacturer</label>
          <input value={manufacturer} onChange={(e) => setManufacturer(e.target.value)} />
          <button className="btn primary">{editingId ? 'Update Medication' : 'Save Medication'}</button>
          {editingId && <button type="button" className="btn ghost" onClick={clearForm}>Cancel</button>}
        </form>

        <div className="card">
          <h2>Medications</h2>
          <table>
            <thead>
              <tr><th>ID</th><th>Name</th><th>Dosage</th><th>Manufacturer</th><th>Used by</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {medications.map((medication) => (
                <tr key={medication.id}>
                  <td>{medication.id}</td>
                  <td>{medication.name}</td>
                  <td>{medication.dosage}</td>
                  <td>{medication.manufacturer}</td>
                  <td>
                    {getPatientsUsing(medication.id).length === 0 && <span className="muted">nobody</span>}
                    {getPatientsUsing(medication.id).map((p) => (
                      <span key={p.id} className="chip">{p.name} {p.surname}</span>
                    ))}
                  </td>
                  <td className="actions">
                    <button className="btn small" onClick={() => handleEdit(medication)}>Edit</button>
                    <button className="btn small danger" onClick={() => handleDelete(medication.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {medications.length === 0 && <p className="muted">No medications yet.</p>}
        </div>
      </div>

      <div className="grid">
        <form className="card" onSubmit={handlePrescribe}>
          <h2>Prescribe Medication</h2>
          <label>Patient</label>
          <select value={selectedPatientId} onChange={(e) => setSelectedPatientId(e.target.value)} required>
            <option value="">-- Select patient --</option>
            {patients.map((p) => (
              <option key={p.id} value={p.id}>{p.name} {p.surname}</option>
            ))}
          </select>
          <label>Medication</label>
          <select value={selectedMedicationId} onChange={(e) => setSelectedMedicationId(e.target.value)} required>
            <option value="">-- Select medication --</option>
            {medications.map((m) => (
              <option key={m.id} value={m.id}>{m.name} ({m.dosage})</option>
            ))}
          </select>
          <button className="btn primary">Prescribe</button>
        </form>

        <div className="card">
          <h2>Prescriptions <small>(patient ↔ medication, many-to-many)</small></h2>
          <table>
            <thead>
              <tr><th>Patient</th><th>Doctor</th><th>Medications (click × to remove)</th></tr>
            </thead>
            <tbody>
              {patients.map((patient) => (
                <tr key={patient.id}>
                  <td>{patient.name} {patient.surname}</td>
                  <td>Dr. {patient.doctor.name} {patient.doctor.surname}</td>
                  <td>
                    {patient.medications.length === 0 && <span className="muted">none</span>}
                    {patient.medications.map((m) => (
                      <span key={m.id} className="chip removable">
                        {m.name}
                        <button title="Remove" onClick={() => handleRemove(m.id, patient.id)}>×</button>
                      </span>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {patients.length === 0 && <p className="muted">No patients yet.</p>}
        </div>
      </div>
    </>
  );
}

export default MedicationsPage;
