import { useState } from 'react';
import { API } from '../config';

function ClinicsPage({ clinics, loadData, showMessage }) {
  const [name, setName] = useState('');
  const [floorNumber, setFloorNumber] = useState('');
  const [editingId, setEditingId] = useState(null);

  function clearForm() {
    setName('');
    setFloorNumber('');
    setEditingId(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const clinic = { name: name, floorNumber: Number(floorNumber) };

    let url = API + '/clinics';
    let method = 'POST';
    if (editingId != null) {
      url = API + '/clinics/' + editingId;
      method = 'PUT';
    }

    const res = await fetch(url, {
      method: method,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(clinic),
    });
    showMessage(await res.text());
    clearForm();
    loadData();
  }

  function handleEdit(clinic) {
    setEditingId(clinic.id);
    setName(clinic.name);
    setFloorNumber(clinic.floorNumber);
  }

  async function handleDelete(id) {
    const res = await fetch(API + '/clinics/' + id, { method: 'DELETE' });
    showMessage(await res.text());
    loadData();
  }

  return (
    <div className="grid">
      <form className="card" onSubmit={handleSubmit}>
        <h2>{editingId ? 'Edit Clinic #' + editingId : 'Add New Clinic'}</h2>
        <label>Clinic Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Cardiology" required />
        <label>Floor Number</label>
        <input type="number" value={floorNumber} onChange={(e) => setFloorNumber(e.target.value)} placeholder="e.g. 2" required />
        <button className="btn primary">{editingId ? 'Update Clinic' : 'Save Clinic'}</button>
        {editingId && <button type="button" className="btn ghost" onClick={clearForm}>Cancel</button>}
      </form>

      <div className="card">
        <h2>Clinics <small>(one clinic → many doctors)</small></h2>
        <table>
          <thead>
            <tr><th>ID</th><th>Name</th><th>Floor</th><th>Doctors</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {clinics.map((clinic) => (
              <tr key={clinic.id}>
                <td>{clinic.id}</td>
                <td>{clinic.name}</td>
                <td>{clinic.floorNumber}</td>
                <td>
                  {clinic.doctors.length === 0 && <span className="muted">none</span>}
                  {clinic.doctors.map((d) => (
                    <span key={d.id} className="chip">Dr. {d.name} {d.surname}</span>
                  ))}
                </td>
                <td className="actions">
                  <button className="btn small" onClick={() => handleEdit(clinic)}>Edit</button>
                  <button className="btn small danger" onClick={() => handleDelete(clinic.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {clinics.length === 0 && <p className="muted">No clinics yet.</p>}
      </div>
    </div>
  );
}

export default ClinicsPage;
