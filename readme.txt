Title: TicketTrack Web Application

1. Purpose and Features
TicketTrack is a full-stack web application designed to manage event ticket buyers.
It allows users to perform CRUD operations (Create, Read, Update, Delete) on buyer records.

Key Features:

Add new buyers through a web form

Search and view existing buyer data

Update buyer details

Delete buyer records

Responsive UI with Bootstrap styling

Backend REST API using Express.js and MySQL

2. Technologies Used
Frontend: HTML, CSS, Bootstrap, JavaScript

Backend: Node.js, Express.js

Database: MySQL with phpMyAdmin

API Format: RESTful, with JSON request/response handling

3. How to Run
i) Backend Setup
Run npm install inside the project root to install required packages

Start server using node server.js or npm start (if using nodemon)

Server runs on: http://localhost:2000

ii) Frontend Access
Open index.html, read.html, create.html, etc. in browser

You can use Live Server in VS Code or open the files manually from the public/ directory

iii) Database Configuration
Launch phpMyAdmin via XAMPP

Import the provided tickettrack.sql file to create the required tables

Ensure database name is set as tickettrack

Make sure your database credentials match those in config.js

MySQL should be running locally on port 3306

4. Data Source Notes
This app does not use any external API or dataset.

All data is user-generated through form submissions

Data is stored and persisted using MySQL, and retrieved through REST API endpoints

