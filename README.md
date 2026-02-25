Employee Identity and Access Management Portal (IAM)

📌 Project Overview:
The Employee Identity and Access Management Portal (IAM) is a web-based application designed to securely manage employee identities, roles, and access permissions within an organization.
This system implements Role-Based Access Control (RBAC) and the Joiner-Mover-Leaver (JML) lifecycle, similar to real enterprise IAM solutions.

🚀 Features ::

🔐 Authentication:
Secure Login System
User Registration
JWT Authentication
Password Encryption (bcrypt)

👥 Role-Based Access Control:
The system supports three roles:

🛠 Admin:
View all employees
Change employee roles (Mover)
Activate / Deactivate employees (Leaver)
Delete employees
Full system access

👨‍💼 HR:
Add new employees (Joiner)
View employee list
Limited access

👤 Employee:
Login securely
View personal profile
Restricted access

🔄 Employee Lifecycle Management (JML)

This project implements the Joiner-Mover-Leaver lifecycle:
Lifecycle	Role	Action
Joiner	HR	Add Employee
Mover	Admin	Change Role
Leaver	Admin	Deactivate/Delete Employee

🛠 Technologies Used -:
Frontend:
HTML
CSS
JavaScript

Backend:
Node.js
Express.js

Database:
MongoDB
Mongoose

Security:
JSON Web Token (JWT)
bcrypt Password Hashing



📂 Project Structure
IAM-SYSTEM
│
├── client
│   ├── css
│   │     style.css
│   │
│   ├── js
│   │     login.js
│   │     register.js
│   │     admin.js
│   │     hr.js
│   │     employee.js
│   │
│   ├── images
│   │     bg.jpg
│   │
│   ├── index.html
│   ├── register.html
│   ├── admin.html
│   ├── hr.html
│   └── employee.html
│
└── server
    ├── config
    │     db.js
    │
    ├── models
    │     User.js
    │
    ├── routes
    │     authRoutes.js
    │     userRoutes.js
    │
    ├── middleware
    │     auth.js
    │
    ├── server.js
    ├── package.json
    └── .env
