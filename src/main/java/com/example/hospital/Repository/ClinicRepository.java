package com.example.hospital.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.example.hospital.Entity.Clinic;

public interface ClinicRepository extends JpaRepository<Clinic, Long> {


	List<Clinic> findByName(String name);
}
