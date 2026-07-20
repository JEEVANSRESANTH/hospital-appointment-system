package com.hospital.appointment_system.service;

import com.hospital.appointment_system.entity.Appointment;
import com.hospital.appointment_system.repository.AppointmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service // Tells Spring this class holds business logic
public class AppointmentService {

    @Autowired
    private AppointmentRepository AppointmentRepository;

    public Appointment bookAppointment(Appointment appointment) {

        boolean isBooked = AppointmentRepository.existsByDoctorAndAppointmentTime(
                appointment.getDoctor(),
                appointment.getAppointmentTime()
        );
        if (isBooked) {
            throw new RuntimeException("Doctor is already booked at this time!");
        }
        return AppointmentRepository.save(appointment);
    }

    public List<Appointment> getAllAppointments() {
        return AppointmentRepository.findAll();
    }
}