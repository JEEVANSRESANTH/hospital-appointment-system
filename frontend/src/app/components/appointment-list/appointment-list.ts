import { Component, OnInit, signal, inject, AfterViewChecked } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppointmentService } from '../../services/appointment';

declare const lucide: any;

@Component({
  selector: 'app-appointment-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './appointment-list.html',
  styleUrl: './appointment-list.css'
})
export class AppointmentListComponent implements OnInit, AfterViewChecked {
  appointments = signal<any[]>([]);
  errorMessage = signal<string>('');

  currentAppointment: any = {
    id: null,
    appointmentTime: '',
    patient: { id: 1, name: '', contactNumber: '', age: 30 },
    doctor: { id: 1, name: '', specialization: '' }
  };
  isEditing: boolean = false;

  private appointmentService = inject(AppointmentService);
  private iconsNeedRefresh = true;

  ngOnInit(): void {
    this.fetchAppointments();
  }

  ngAfterViewChecked(): void {
    if (this.iconsNeedRefresh) {
      lucide.createIcons();
      this.iconsNeedRefresh = false;
    }
  }

  fetchAppointments() {
    this.appointmentService.getAppointments().subscribe({
      next: (data) => {
        this.appointments.set(data);
        this.iconsNeedRefresh = true;
      },
      error: (err) => {
        this.errorMessage.set('Failed to load appointments.');
        console.error(err);
      }
    });
  }

  saveAppointment() {
    if (this.isEditing) {
      this.appointmentService.updateAppointment(this.currentAppointment.id, this.currentAppointment).subscribe({
        next: () => {
          this.fetchAppointments();
          this.resetForm();
        },
        error: (err) => console.error('Failed to update', err)
      });
    } else {
      const { id, ...newAppointment } = this.currentAppointment;
      this.appointmentService.createAppointment(newAppointment).subscribe({
        next: () => {
          this.fetchAppointments();
          this.resetForm();
        },
        error: (err) => console.error('Failed to create', err)
      });
    }
  }

  editAppointment(appt: any) {
    this.isEditing = true;
    this.currentAppointment = JSON.parse(JSON.stringify(appt));
  }

  resetForm() {
    this.isEditing = false;
    this.currentAppointment = {
      id: null,
      appointmentTime: '',
      patient: { id: 1, name: '', contactNumber: '', age: 30 },
      doctor: { id: 1, name: '', specialization: '' }
    };
  }

  deleteAppointment(id: number) {
    if (confirm('Are you sure you want to delete this appointment?')) {
      this.appointmentService.deleteAppointment(id).subscribe({
        next: () => this.fetchAppointments(),
        error: (err) => console.error('Failed to delete', err)
      });
    }
  }

  trackById(index: number, item: any): number {
    return item.id;
  }
}
