# Employee Management Dashboard

## Project Overview
A React.js based Employee Management Dashboard that allows users to securely log in and manage employee records. The application supports adding, editing, deleting employees along with image upload, filtering, searching, and printing employee data.

## Tech Stack
- React.js
- React Router DOM
- JavaScript (ES6)
- HTML5 & CSS3
- LocalStorage (for authentication)
- UUID (for unique employee IDs)

## Features
- Login authentication with protected routes
- Employee dashboard with summary statistics
- Add, Edit, Delete employee records
- Profile image upload with preview
- Search by employee name
- Filter by gender and active/inactive status
- Print employee list
- Clean and responsive UI

## Steps to Run the Project Locally
1. Clone the repository
   ```bash
   git clone <repository-url>
Navigate to the project folder

bash
Copy code
cd employee-management-dashboard
Install dependencies

bash
Copy code
npm install
Start the application

bash
Copy code
npm start

## Assumptions & Design Decisions
Authentication is mocked using LocalStorage

Employee data is stored in local component state (no backend API)

Focus was on functionality and clean UI over third-party UI libraries

The same form is reused for both Add and Edit operations