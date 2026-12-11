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

import com.example.hospital.Entity.MedicalRecord;
import com.example.hospital.Service.MedicalRecordService;

@RestController
@RequestMapping("records")
public class MedicalRecordController {

	@Autowired
	MedicalRecordService recordSer;

	@GetMapping
	public List<MedicalRecord> getRecords() {
		return recordSer.getAll();
	}

	@GetMapping("{id}")
	public Optional<MedicalRecord> getRecord(@PathVariable("id") Long id) {
		return recordSer.getARecord(id);
	}

	@GetMapping("patient/{patientId}")
	public Optional<MedicalRecord> getRecordByPatientId(@PathVariable("patientId") Long patientId) {
		return recordSer.getRecordByPatientId(patientId);
	}

	@PostMapping("patient/{patientId}")
	public String newRecord(@PathVariable("patientId") Long patientId, @RequestBody MedicalRecord r) {
		return recordSer.newRecord(patientId, r);
	}

	@PutMapping("{id}")
	public String updateRecord(@PathVariable("id") Long id, @RequestBody MedicalRecord r) {
		return recordSer.updateRecord(id, r);
	}

	@DeleteMapping("{id}")
	public String deleteRecord(@PathVariable("id") Long id) {
		return recordSer.deleteRecord(id);
	}
}
