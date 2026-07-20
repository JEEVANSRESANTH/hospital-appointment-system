package com.hospital.appointment_system.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;

@Entity
@Data
@Table(name = "appointments")
public class Appointment {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private LocalDateTime appointmentTime;

    @ManyToOne // Multiple appointments can belong to one Doctor
    @JoinColumn(name = "doctor_id", nullable = false)
    private Doctor doctor;

    @ManyToOne // Multiple appointments can belong to one Patient
    @JoinColumn(name = "patient_id", nullable = false)
    private Patient patient;
}