# Student Management System

## Project Overview
The Student Management System is an Angular-based frontend application designed to manage student records easily. It provides a simple and user-friendly interface for administrators to add, view, search, update, and delete student information.

## Features
- Dashboard displaying total students and courses.
- View all student records.
- Add new student details.
- Edit existing student information.
- Delete student records.
- Search students by name, email, or course.
- Form validation for student details.
- Empty state message when no records are available.
- Angular routing for page navigation.

## Technologies Used
- Angular 22
- TypeScript
- HTML5
- CSS3
- Visual Studio Code

## Project Structure
text
src/
 └── app/
     ├── components/
     │   ├── dashboard/
     │   ├── student-list/
     │   └── student-form/
     ├── models/
     ├── services/
     ├── app.routes.ts
     ├── app.config.ts
     ├── app.ts
     ├── app.html
     └── app.css


## Data Storage
The application uses an in-memory array managed through an Angular service. No backend or database is required.

*Note:* Student records reset when the application is restarted or refreshed.

## Installation and Execution

1. Install Node.js and Angular CLI.
2. Open the project folder in Visual Studio Code.
3. Open the terminal.
4. Install dependencies:

bash
npm install


5. Start the development server:

bash
ng serve


6. Open the browser:

text
http://localhost:4200


## Build
To create a production build, run:

bash
ng build


## Project Type
Frontend Development Assignment – Student Management System.