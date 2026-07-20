package com.hospital.appointment_system;

import com.hospital.appointment_system.entity.Doctor;
import com.hospital.appointment_system.repository.DoctorRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class AppointmentSystemApplication {

	public static void main(String[] args) {
		SpringApplication.run(AppointmentSystemApplication.class, args);
	}

	@Bean
	public CommandLineRunner run(DoctorRepository doctorRepository) {
		return args -> {
			Doctor doc = new Doctor();
			doc.setName("Dr. Smith");
			doc.setSpecialization("Cardiology");
			doctorRepository.save(doc);
			System.out.println("Doctor saved to database!");
		};
	}
}