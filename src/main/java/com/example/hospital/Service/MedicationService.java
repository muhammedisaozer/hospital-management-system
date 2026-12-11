package com.example.hospital.Service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.example.hospital.Entity.Medication;
import com.example.hospital.Entity.Patient;
import com.example.hospital.Repository.MedicationRepository;
import com.example.hospital.Repository.PatientRepository;

@Service
public class MedicationService {

	@Autowired
	MedicationRepository medicationRep;

	@Autowired
	PatientRepository patientRep;

	public List<Medication> getAll() {
		return medicationRep.findAll();
	}

	public Optional<Medication> getAMedication(Long id) {
		return medicationRep.findById(id);
	}

	public List<Medication> searchByName(String name) {
		return medicationRep.findByNameContainingIgnoreCase(name);
	}

	public List<Medication> getMedicationsByPatientId(Long patientId) {
		return medicationRep.findByPatientsId(patientId);
	}

	@Transactional
	public List<Patient> getPatientsByMedicationId(Long id) {
		return medicationRep.findById(id).map(m -> List.copyOf(m.getPatients())).orElse(List.of());
	}

	public String saveMedication(Medication m) {
		m.setId(null);
		medicationRep.save(m);
		return "Medication Saved!";
	}

	public String updateMedication(Long id, Medication m) {
		Optional<Medication> opt = medicationRep.findById(id);
		if (opt.isEmpty()) {
			return "Medication not found!";
		}
		Medication existing = opt.get();
		existing.setName(m.getName());
		existing.setDosage(m.getDosage());
		existing.setManufacturer(m.getManufacturer());
		medicationRep.save(existing);
		return "Medication Updated!";
	}

	@Transactional
	public String deleteMedication(Long id) {
		Optional<Medication> opt = medicationRep.findById(id);
		if (opt.isEmpty()) {
			return "Medication not found!";
		}
		Medication m = opt.get();
		for (Patient p : m.getPatients()) {
			p.getMedications().remove(m);
		}
		medicationRep.delete(m);
		return "Medication Deleted!";
	}

	@Transactional
	public String prescribe(Long patientId, Long medicationId) {
		Optional<Patient> patient = patientRep.findById(patientId);
		Optional<Medication> medication = medicationRep.findById(medicationId);
		if (patient.isEmpty() || medication.isEmpty()) {
			return "Patient or Medication not found!";
		}
		Patient p = patient.get();
		if (p.getMedications().contains(medication.get())) {
			return "Patient already uses this medication!";
		}
		p.getMedications().add(medication.get());
		patientRep.save(p);
		return "Medication prescribed to the patient!";
	}

	@Transactional
	public String unprescribe(Long patientId, Long medicationId) {
		Optional<Patient> patient = patientRep.findById(patientId);
		if (patient.isEmpty()) {
			return "Patient not found!";
		}
		Patient p = patient.get();
		boolean removed = p.getMedications().removeIf(m -> m.getId().equals(medicationId));
		if (!removed) {
			return "Patient does not use this medication!";
		}
		patientRep.save(p);
		return "Medication removed from the patient!";
	}
}
