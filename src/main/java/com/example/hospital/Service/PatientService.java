package com.example.hospital.Service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.hospital.Entity.Doctor;
import com.example.hospital.Entity.Patient;
import com.example.hospital.Repository.DoctorRepository;
import com.example.hospital.Repository.PatientRepository;

@Service
public class PatientService {

	@Autowired
	PatientRepository patientRep;

	@Autowired
	DoctorRepository doctorRep;

	public List<Patient> getAll() {
		return patientRep.findAll();
	}

	public Optional<Patient> getAPatient(Long id) {
		return patientRep.findById(id);
	}

	public List<Patient> getPatientsBySurname(String surname) {
		return patientRep.findBySurname(surname);
	}

	
	public List<Patient> getPatientsByDoctorId(Long doctorId) {
		return patientRep.findByDoctorId(doctorId);
	}

	
	public String newPatient(Long doctorId, Patient p) {
		Optional<Doctor> doctor = doctorRep.findById(doctorId);
		if (doctor.isEmpty()) {
			return "Doctor not found!";
		}
		p.setId(null);
		p.setDoctor(doctor.get());
		if (p.getMedicalRecord() != null) {
			p.getMedicalRecord().setId(null);
			p.getMedicalRecord().setPatient(p);
		}
		patientRep.save(p);
		return "Patient Saved!";
	}

	public String updatePatient(Long id, Patient p) {
		Optional<Patient> opt = patientRep.findById(id);
		if (opt.isEmpty()) {
			return "Patient not found!";
		}
		Patient existing = opt.get();
		existing.setName(p.getName());
		existing.setSurname(p.getSurname());
		existing.setPhone(p.getPhone());
		patientRep.save(existing);
		return "Patient Updated!";
	}

	public String assignDoctor(Long patientId, Long doctorId) {
		Optional<Patient> patient = patientRep.findById(patientId);
		Optional<Doctor> doctor = doctorRep.findById(doctorId);
		if (patient.isEmpty() || doctor.isEmpty()) {
			return "Patient or Doctor not found!";
		}
		Patient p = patient.get();
		p.setDoctor(doctor.get());
		patientRep.save(p);
		return "Patient assigned to the doctor!";
	}

	public String deletePatient(Long id) {
		if (!patientRep.existsById(id)) {
			return "Patient not found!";
		}
		patientRep.deleteById(id);
		return "Patient Deleted!";
	}

	@Transactional
	public String removePatientsByDoctorId(Long doctorId) {
		if (!doctorRep.existsById(doctorId)) {
			return "Doctor not found!";
		}
		List<Patient> patients = patientRep.findByDoctorId(doctorId);
		if (patients.isEmpty()) {
			return "This doctor has no patients.";
		}
		int count = patients.size();
		patientRep.deleteAll(patients);
		return count + " patient(s) removed!";
	}
}
