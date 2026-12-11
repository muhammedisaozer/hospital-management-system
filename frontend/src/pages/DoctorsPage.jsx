import { useState } from 'react';
import { API } from '../config';

function DoctorsPage({ doctors, clinics, loadData, showMessage }) {
  const [name, setName] = useState('');
  const [surname, setSurname] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [clinicId, setClinicId] = useState('');
  const [editingDoctor, setEditingDoctor] = useState(null);
  const [search, setSearch] = useState('');

  function clearForm() {
    setName('');
    setSurname('');
    setSpecialty('');
    setClinicId('');
    setEditingDoctor(null);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const doctor = { name: name, surname: surname, specialty: specialty };

    if (editingDoctor == null) {
      const res = await fetch(API + '/doctors/clinic/' + clinicId, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(doctor),
      });
      showMessage(await res.text());
    } else {
      const res = await fetch(API + '/doctors/' + editingDoctor.id, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(doctor),
      });
      showMessage(await res.text());

      if (String(editingDoctor.clinic.id) !== String(clinicId)) {
        const moveRes = await fetch(API + '/doctors/' + editingDoctor.id + '/clinic/' + clinicId, { method: 'PUT' });
        showMessage(await moveRes.text());
      }
    }
    clearForm();
    loadData();
  }

  function handleEdit(doctor) {
    setEditingDoctor(doctor);
    setName(doctor.name);
    setSurname(doctor.surname);
    setSpecialty(doctor.specialty);
    setClinicId(doctor.clinic.id);
  }

  async function handleDelete(id) {
    const res = await fetch(API + '/doctors/' + id, { method: 'DELETE' });
    showMessage(await res.text());
    loadData();
  }

  const filteredDoctors = doctors.filter((d) =>
    (d.name + ' ' + d.surname + ' ' + d.specialty).toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="grid">
      <form className="card" onSubmit={handleSubmit}>
        <h2>{editingDoctor ? 'Edit Doctor #' + editingDoctor.id : 'Add New Doctor'}</h2>
        <label>First Name</label>
        <input value={name} onChange={(e) => setName(e.target.value)} required />
        <label>Last Name</label>
        <input value={surname} onChange={(e) => setSurname(e.target.value)} required />
        <label>Specialty</label>
        <input value={specialty} onChange={(e) => setSpecialty(e.target.value)} placeholder="e.g. Cardiologist" required />
        <label>Clinic</label>
        <select value={clinicId} onChange={(e) => setClinicId(e.target.value)} required>
          <option value="">-- Select clinic --</option>
          {clinics.map((c) => (
            <option key={c.id} value={c.id}>{c.name} (floor {c.floorNumber})</option>
          ))}
        </select>
        <button className="btn primary">{editingDoctor ? 'Update Doctor' : 'Save Doctor'}</button>
        {editingDoctor && <button type="button" className="btn ghost" onClick={clearForm}>Cancel</button>}
      </form>

      <div className="card">
        <div className="card-head">
          <h2>Doctors <small>(one doctor → many patients)</small></h2>
          <input className="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search name or specialty..." />
        </div>
        <table>
          <thead>
            <tr><th>ID</th><th>Doctor</th><th>Specialty</th><th>Clinic</th><th>Patients</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {filteredDoctors.map((doctor) => (
              <tr key={doctor.id}>
                <td>{doctor.id}</td>
                <td>Dr. {doctor.name} {doctor.surname}</td>
                <td>{doctor.specialty}</td>
                <td>{doctor.clinic.name}</td>
                <td><span className="badge">{doctor.patients.length}</span></td>
                <td className="actions">
                  <button className="btn small" onClick={() => handleEdit(doctor)}>Edit</button>
                  <button className="btn small danger" onClick={() => handleDelete(doctor.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredDoctors.length === 0 && <p className="muted">No doctors found.</p>}
      </div>
    </div>
  );
}

export default DoctorsPage;
