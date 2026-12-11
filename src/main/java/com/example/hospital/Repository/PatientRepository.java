package com.example.hospital.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.hospital.Entity.Patient;

public interface PatientRepository extends JpaRepository<Patient, Long> {


	List<Patient> findByDoctorId(Long doctorId);


	List<Patient> findBySurname(String surname);
}
