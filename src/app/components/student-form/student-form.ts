import { Component, EventEmitter, Output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { StudentService } from '../../services/student';

@Component({
  selector: 'app-student-form',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-form.html',
  styleUrl: './student-form.css'
})
export class StudentForm {

  @Output() studentAdded = new EventEmitter<void>();

  student = {
    id: 0,
    name: '',
    email: '',
    course: '',
    age: 0,
    phone: ''
  };

  constructor(
    private studentService: StudentService,
    private router: Router
  ) {}

  addStudent(): void {
    this.studentService.addStudent({ ...this.student });

    this.studentAdded.emit();

    this.resetForm();

    alert('Student added successfully!');

    this.router.navigate(['/students']);
  }

  resetForm(): void {
    this.student = {
      id: 0,
      name: '',
      email: '',
      course: '',
      age: 0,
      phone: ''
    };
  }
}