import { Component } from '@angular/core';
import { AppointmentListComponent } from './components/appointment-list/appointment-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [AppointmentListComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  title = 'frontend';
}
