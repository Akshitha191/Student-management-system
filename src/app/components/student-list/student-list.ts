import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../../services/student';
import { Student } from '../../models/student';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList {

  searchText = '';
  students: Student[] = [];
  selectedStudent: Student | null = null;

  constructor(private studentService: StudentService) {
    this.loadStudents();
  }

  loadStudents(): void {
    this.students = this.studentService.getStudents();
  }

  search(): void {
    this.students = this.searchText.trim()
      ? this.studentService.searchStudents(this.searchText)
      : this.studentService.getStudents();
  }

  editStudent(student: Student): void {
    this.selectedStudent = { ...student };
  }

  saveEdit(): void {
    if (this.selectedStudent) {
      this.studentService.updateStudent(this.selectedStudent);
      this.selectedStudent = null;
      this.loadStudents();
    }
  }

  cancelEdit(): void {
    this.selectedStudent = null;
  }

  deleteStudent(id: number): void {
    if (confirm('Are you sure you want to delete this student?')) {
      this.studentService.deleteStudent(id);
      this.loadStudents();
    }
  }
}
