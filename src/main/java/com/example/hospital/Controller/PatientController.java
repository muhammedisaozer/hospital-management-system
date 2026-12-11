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

import com.example.hospital.Entity.Patient;
import com.example.hospital.Service.PatientService;

@RestController
@RequestMapping("patients")
public class PatientController {

	@Autowired
	PatientService patientSer;

	@GetMapping
	public List<Patient> getPatients() {
		return patientSer.getAll();
	}

	@GetMapping("{id}")
	public Optional<Patient> getPatient(@PathVariable("id") Long id) {
		return patientSer.getAPatient(id);
	}

	@GetMapping("surname/{surname}")
	public List<Patient> getPatientsBySurname(@PathVariable("surname") String surname) {
		return patientSer.getPatientsBySurname(surname);
	}

	@PostMapping("doctor/{doctorId}")
	public String newPatient(@PathVariable("doctorId") Long doctorId, @RequestBody Patient p) {
		return patientSer.newPatient(doctorId, p);
	}

	@PutMapping("{id}")
	public String updatePatient(@PathVariable("id") Long id, @RequestBody Patient p) {
		return patientSer.updatePatient(id, p);
	}

	@PutMapping("{patientId}/doctor/{doctorId}")
	public String assignDoctor(@PathVariable("patientId") Long patientId, @PathVariable("doctorId") Long doctorId) {
		return patientSer.assignDoctor(patientId, doctorId);
	}

	@DeleteMapping("{id}")
	public String deletePatient(@PathVariable("id") Long id) {
		return patientSer.deletePatient(id);
	}

	@DeleteMapping("doctor/{doctorId}")
	public String removePatientsByDoctorId(@PathVariable("doctorId") Long doctorId) {
		return patientSer.removePatientsByDoctorId(doctorId);
	}
}
