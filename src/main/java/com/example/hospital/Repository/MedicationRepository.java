package com.example.hospital.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.hospital.Entity.Medication;

public interface MedicationRepository extends JpaRepository<Medication, Long> {

	List<Medication> findByNameContainingIgnoreCase(String name);

	List<Medication> findByPatientsId(Long patientId);
}
