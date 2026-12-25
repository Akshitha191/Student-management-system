# Student Management System

## Overview

The Student Management System is a web-based application developed using Angular to simplify and organize student record management.

The application provides an interactive dashboard where users can manage student information, view records, update details, and search for students efficiently.

The project focuses on providing a simple, organized, and user-friendly interface for managing student data.

## Table of Contents

1. Project Overview
2. Features
3. Technologies Used
4. Application Modules
5. Project Structure
6. Installation and Setup
7. Running the Application
8. Building the Project
9. Data Storage
10. Future Enhancements
11. Contributors

## Features

### Dashboard
- Displays the total number of students.
- Shows course statistics.
- Displays recently added student records.
- Provides quick navigation to different modules.

### Student Management
- Add new student information.
- View all registered students.
- Edit existing student details.
- Delete student records.
- Search students using name, email, or course.

### Form Validation
- Validates required fields.
- Prevents submission of invalid student information.
- Provides a structured student registration form.

### Navigation
- Dashboard navigation.
- Student list navigation.
- Add student navigation.
- Angular routing between application modules.

## Technologies Used

| Technology | Usage |
|---|---|
| Angular | Frontend application development |
| TypeScript | Application logic |
| HTML5 | Structure of web pages |
| CSS3 | Styling and layout |
| Node.js | JavaScript runtime |
| npm | Package management |
| Git | Version control |
| GitHub | Source code repository |

## Application Modules

| Module | Description |
|---|---|
| Dashboard | Displays student statistics and recent records |
| Student List | Displays and manages student records |
| Student Form | Adds and updates student information |
| Student Service | Handles student data operations |
| Routing | Manages navigation between components |

## Project Structure

text
student-management-ui/
│
├── public/
│
├── src/
│   └── app/
│       │
│       ├── components/
│       │   ├── dashboard/
│       │   ├── student-list/
│       │   └── student-form/
│       │
│       ├── services/
│       │
│       ├── app.ts
│       ├── app.html
│       ├── app.css
│       ├── app.routes.ts
│       └── app.config.ts
│
├── angular.json
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md


## Installation and Setup

### Prerequisites

Ensure that the following software is installed:

- Node.js
- npm
- Angular CLI
- Visual Studio Code

### Step 1: Clone the Repository

bash
git clone https://github.com/Akshitha191/Student-management-system.git


### Step 2: Navigate to the Project Directory

bash
cd Student-management-system


### Step 3: Install Dependencies

bash
npm install


This command installs all the dependencies required to run the Angular application.

## Running the Application

Start the Angular development server using:

bash
ng serve


For Windows PowerShell, use:

bash
ng.cmd serve


After the server starts successfully, open the browser and navigate to:

text
http://localhost:4200/


The application will automatically reload when source files are modified.

## Building the Project

To create a production build, execute:

bash
ng build


The generated build files will be stored in the dist/ directory.

## Data Storage

The current application uses an Angular service with in-memory data storage to manage student records.

Student information is maintained while the application is running. Since permanent database storage has not yet been implemented, records may reset after refreshing or restarting the application.

## Future Enhancements

- Backend API integration.
- Database connectivity for permanent data storage.
- User authentication and authorization.
- Advanced search and filtering options.
- Pagination for student records.
- Improved data management and reporting.

## Contributors

*Akshitha*

GitHub Profile: https://github.com/Akshitha191