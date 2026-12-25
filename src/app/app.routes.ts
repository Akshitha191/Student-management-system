import { Routes } from '@angular/router';
import { Dashboard } from './components/dashboard/dashboard';
import { StudentList } from './components/student-list/student-list';
import { StudentForm } from './components/student-form/student-form';

export const routes: Routes = [
  { path: '', component: Dashboard },
  { path: 'dashboard', component: Dashboard },
  { path: 'students', component: StudentList },
  { path: 'add-student', component: StudentForm },
  { path: '**', redirectTo: '' }
];