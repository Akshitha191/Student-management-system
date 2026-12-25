import { Injectable } from '@angular/core';
import { Student } from '../models/student';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private students: Student[] = [
    {
      id: 1,
      name: 'Akshitha',
      email: 'akshitha@gmail.com',
      course: 'Angular',
      age: 22,
      phone: '9876543210'
    },
    {
      id: 2,
      name: 'Nandini',
      email: 'nandini@gmail.com',
      course: 'Java',
      age: 23,
      phone: '9876543211'
    }
  ];

  getStudents(): Student[] {
    return this.students;
  }

  addStudent(student: Student): void {
    student.id = this.students.length
      ? Math.max(...this.students.map(s => s.id)) + 1
      : 1;
    this.students.push(student);
  }

  updateStudent(updatedStudent: Student): void {
    const index = this.students.findIndex(s => s.id === updatedStudent.id);
    if (index !== -1) {
      this.students[index] = updatedStudent;
    }
  }

  deleteStudent(id: number): void {
    this.students = this.students.filter(s => s.id !== id);
  }

  searchStudents(keyword: string): Student[] {
    return this.students.filter(s =>
      s.name.toLowerCase().includes(keyword.toLowerCase()) ||
      s.email.toLowerCase().includes(keyword.toLowerCase()) ||
      s.course.toLowerCase().includes(keyword.toLowerCase())
    );
  }
}