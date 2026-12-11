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

import com.example.hospital.Entity.Doctor;
import com.example.hospital.Entity.Patient;
import com.example.hospital.Service.DoctorService;
import com.example.hospital.Service.PatientService;

@RestController
@RequestMapping("doctors")
public class DoctorController {

	@Autowired
	DoctorService doctorSer;

	@Autowired
	PatientService patientSer;

	@GetMapping
	public List<Doctor> getDoctors() {
		return doctorSer.getAll();
	}

	@GetMapping("{id}")
	public Optional<Doctor> getDoctor(@PathVariable("id") Long id) {
		return doctorSer.getADoctor(id);
	}

	@GetMapping("specialty/{specialty}")
	public List<Doctor> getDoctorsBySpecialty(@PathVariable("specialty") String specialty) {
		return doctorSer.getDoctorsBySpecialty(specialty);
	}

	@GetMapping("{id}/patients")
	public List<Patient> getPatientsByDoctorId(@PathVariable("id") Long id) {
		return patientSer.getPatientsByDoctorId(id);
	}

	@PostMapping("clinic/{clinicId}")
	public String newDoctor(@PathVariable("clinicId") Long clinicId, @RequestBody Doctor d) {
		return doctorSer.newDoctor(clinicId, d);
	}

	@PutMapping("{id}")
	public String updateDoctor(@PathVariable("id") Long id, @RequestBody Doctor d) {
		return doctorSer.updateDoctor(id, d);
	}

	@PutMapping("{doctorId}/clinic/{clinicId}")
	public String moveDoctor(@PathVariable("doctorId") Long doctorId, @PathVariable("clinicId") Long clinicId) {
		return doctorSer.moveDoctor(doctorId, clinicId);
	}

	@DeleteMapping("{id}")
	public String deleteDoctor(@PathVariable("id") Long id) {
		return doctorSer.deleteDoctor(id);
	}
}
