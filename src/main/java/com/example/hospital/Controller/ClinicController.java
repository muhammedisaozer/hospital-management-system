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

import com.example.hospital.Entity.Clinic;
import com.example.hospital.Entity.Doctor;
import com.example.hospital.Service.ClinicService;

@RestController
@RequestMapping("clinics")
public class ClinicController {

	@Autowired
	ClinicService clinicSer;

	@GetMapping
	public List<Clinic> getClinics() {
		return clinicSer.getAll();
	}

	@GetMapping("{id}")
	public Optional<Clinic> getClinic(@PathVariable("id") Long id) {
		return clinicSer.getAClinic(id);
	}

	@GetMapping("{id}/doctors")
	public List<Doctor> getDoctorsByClinicId(@PathVariable("id") Long id) {
		return clinicSer.getDoctorsByClinicId(id);
	}

	@PostMapping
	public String newClinic(@RequestBody Clinic c) {
		return clinicSer.saveClinic(c);
	}

	@PutMapping("{id}")
	public String updateClinic(@PathVariable("id") Long id, @RequestBody Clinic c) {
		return clinicSer.updateClinic(id, c);
	}

	@DeleteMapping("{id}")
	public String deleteClinic(@PathVariable("id") Long id) {
		return clinicSer.deleteClinic(id);
	}
}
