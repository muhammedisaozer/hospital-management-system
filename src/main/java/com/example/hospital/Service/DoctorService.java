package com.example.hospital.Service;

import java.util.List;
import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.hospital.Entity.Clinic;
import com.example.hospital.Entity.Doctor;
import com.example.hospital.Repository.ClinicRepository;
import com.example.hospital.Repository.DoctorRepository;
import com.example.hospital.Repository.PatientRepository;

@Service
public class DoctorService {

	@Autowired
	DoctorRepository doctorRep;

	@Autowired
	ClinicRepository clinicRep;

	@Autowired
	PatientRepository patientRep;

	public List<Doctor> getAll() {
		return doctorRep.findAll();
	}

	public Optional<Doctor> getADoctor(Long id) {
		return doctorRep.findById(id);
	}

	public List<Doctor> getDoctorsBySpecialty(String specialty) {
		return doctorRep.findBySpecialty(specialty);
	}

	
	public String newDoctor(Long clinicId, Doctor d) {
		Optional<Clinic> clinic = clinicRep.findById(clinicId);
		if (clinic.isEmpty()) {
			return "Clinic not found!";
		}
		d.setId(null);
		d.setClinic(clinic.get());
		doctorRep.save(d);
		return "Doctor Saved!";
	}

	public String updateDoctor(Long id, Doctor d) {
		Optional<Doctor> opt = doctorRep.findById(id);
		if (opt.isEmpty()) {
			return "Doctor not found!";
		}
		Doctor existing = opt.get();
		existing.setName(d.getName());
		existing.setSurname(d.getSurname());
		existing.setSpecialty(d.getSpecialty());
		doctorRep.save(existing);
		return "Doctor Updated!";
	}

	
	public String moveDoctor(Long doctorId, Long clinicId) {
		Optional<Doctor> doctor = doctorRep.findById(doctorId);
		Optional<Clinic> clinic = clinicRep.findById(clinicId);
		if (doctor.isEmpty() || clinic.isEmpty()) {
			return "Doctor or Clinic not found!";
		}
		Doctor d = doctor.get();
		d.setClinic(clinic.get());
		doctorRep.save(d);
		return "Doctor moved to the new clinic!";
	}

	public String deleteDoctor(Long id) {
		if (!doctorRep.existsById(id)) {
			return "Doctor not found!";
		}
		if (!patientRep.findByDoctorId(id).isEmpty()) {
			return "Doctor has patients! Remove or reassign them first.";
		}
		doctorRep.deleteById(id);
		return "Doctor Deleted!";
	}
}
