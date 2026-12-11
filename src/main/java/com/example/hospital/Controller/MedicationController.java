package com.example.hospital.Controller;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.hospital.Entity.Medication;
import com.example.hospital.Entity.Patient;
import com.example.hospital.Service.MedicationService;

@RestController
@RequestMapping("medications")
public class MedicationController {

	@Autowired
	MedicationService medicationSer;

	@GetMapping
	public List<Medication> getMedications() {
		return medicationSer.getAll();
	}

	@GetMapping("{id}")
	public Optional<Medication> getMedication(@PathVariable("id") Long id) {
		return medicationSer.getAMedication(id);
	}

	@GetMapping("search/{name}")
	public List<Medication> searchByName(@PathVariable("name") String name) {
		return medicationSer.searchByName(name);
	}

	@GetMapping("{id}/patients")
	public List<Patient> getPatientsByMedicationId(@PathVariable("id") Long id) {
		return medicationSer.getPatientsByMedicationId(id);
	}

	@GetMapping("patient/{patientId}")
	public List<Medication> getMedicationsByPatientId(@PathVariable("patientId") Long patientId) {
		return medicationSer.getMedicationsByPatientId(patientId);
	}

	@PostMapping
	public String newMedication(@RequestBody Medication m) {
		return medicationSer.saveMedication(m);
	}

	@PutMapping("{id}")
	public String updateMedication(@PathVariable("id") Long id, @RequestBody Medication m) {
		return medicationSer.updateMedication(id, m);
	}

	@PostMapping("{medicationId}/patient/{patientId}")
	public String prescribe(@PathVariable("medicationId") Long medicationId, @PathVariable("patientId") Long patientId) {
		return medicationSer.prescribe(patientId, medicationId);
	}

	@DeleteMapping("{medicationId}/patient/{patientId}")
	public String unprescribe(@PathVariable("medicationId") Long medicationId, @PathVariable("patientId") Long patientId) {
		return medicationSer.unprescribe(patientId, medicationId);
	}

	@DeleteMapping("{id}")
	public String deleteMedication(@PathVariable("id") Long id) {
		return medicationSer.deleteMedication(id);
	}
}
