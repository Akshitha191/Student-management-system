import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {

  constructor(public studentService: StudentService) {}

  get totalStudents(): number {
    return this.studentService.getStudents().length;
  }

  get totalCourses(): number {
    return new Set(
      this.studentService.getStudents().map(s => s.course)
    ).size;
  }

  get recentStudents() {
    return [...this.studentService.getStudents()]
      .sort((a, b) => b.id - a.id)
      .slice(0, 5);
  }
}
