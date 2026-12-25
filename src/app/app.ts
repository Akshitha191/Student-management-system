import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink } from '@angular/router';

import { Dashboard } from './components/dashboard/dashboard';
import { StudentList } from './components/student-list/student-list';
import { StudentForm } from './components/student-form/student-form';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    Dashboard,
    StudentList,
    StudentForm
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  activePage = 'dashboard';

  refreshStudents = 0;

  studentAdded(): void {
    this.refreshStudents++;
  }
}