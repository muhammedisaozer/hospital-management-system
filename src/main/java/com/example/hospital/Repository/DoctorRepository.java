package com.example.hospital.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.hospital.Entity.Doctor;

public interface DoctorRepository extends JpaRepository<Doctor, Long> {

	List<Doctor> findByClinicId(Long clinicId);

	List<Doctor> findBySpecialty(String specialty);
}
