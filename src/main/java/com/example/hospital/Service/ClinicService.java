package com.example.hospital.Service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.hospital.Entity.Clinic;
import com.example.hospital.Entity.Doctor;
import com.example.hospital.Repository.ClinicRepository;
import com.example.hospital.Repository.DoctorRepository;

@Service
public class ClinicService {

	@Autowired
	ClinicRepository clinicRep;

	@Autowired
	DoctorRepository doctorRep;

	public List<Clinic> getAll() {
		return clinicRep.findAll();
	}

	public Optional<Clinic> getAClinic(Long id) {
		return clinicRep.findById(id);
	}

	public String saveClinic(Clinic c) {
		c.setId(null); 
		clinicRep.save(c);
		return "Clinic Saved!";
	}

	public String updateClinic(Long id, Clinic c) {
		Optional<Clinic> opt = clinicRep.findById(id);
		if (opt.isEmpty()) {
			return "Clinic not found!";
		}
		Clinic existing = opt.get();
		existing.setName(c.getName());
		existing.setFloorNumber(c.getFloorNumber());
		clinicRep.save(existing);
		return "Clinic Updated!";
	}

	public String deleteClinic(Long id) {
		if (!clinicRep.existsById(id)) {
			return "Clinic not found!";
		}
		if (!doctorRep.findByClinicId(id).isEmpty()) {
			return "Clinic has doctors! Move or remove them first.";
		}
		clinicRep.deleteById(id);
		return "Clinic Deleted!";
	}

	
	public List<Doctor> getDoctorsByClinicId(Long clinicId) {
		return doctorRep.findByClinicId(clinicId);
	}
}
