package com.example.hospital.Service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.hospital.Entity.MedicalRecord;
import com.example.hospital.Entity.Patient;
import com.example.hospital.Repository.MedicalRecordRepository;
import com.example.hospital.Repository.PatientRepository;

@Service
public class MedicalRecordService {

	@Autowired
	MedicalRecordRepository recordRep;

	@Autowired
	PatientRepository patientRep;

	public List<MedicalRecord> getAll() {
		return recordRep.findAll();
	}

	public Optional<MedicalRecord> getARecord(Long id) {
		return recordRep.findById(id);
	}

	
	public Optional<MedicalRecord> getRecordByPatientId(Long patientId) {
		return recordRep.findByPatientId(patientId);
	}

	
	public String newRecord(Long patientId, MedicalRecord r) {
		Optional<Patient> patient = patientRep.findById(patientId);
		if (patient.isEmpty()) {
			return "Patient not found!";
		}
		if (recordRep.findByPatientId(patientId).isPresent()) {
			return "This patient already has a medical record!";
		}
		r.setId(null);
		r.setPatient(patient.get());
		recordRep.save(r);
		return "Medical Record Saved!";
	}

	public String updateRecord(Long id, MedicalRecord r) {
		Optional<MedicalRecord> opt = recordRep.findById(id);
		if (opt.isEmpty()) {
			return "Medical Record not found!";
		}
		MedicalRecord existing = opt.get();
		existing.setBloodType(r.getBloodType());
		existing.setDiagnosis(r.getDiagnosis());
		existing.setNotes(r.getNotes());
		recordRep.save(existing);
		return "Medical Record Updated!";
	}

	public String deleteRecord(Long id) {
		if (!recordRep.existsById(id)) {
			return "Medical Record not found!";
		}
		recordRep.deleteById(id);
		return "Medical Record Deleted!";
	}
}
