# Smart Student Helpdesk

> A web-based complaint management system that helps students submit complaints, track their status, and communicate with the team responsible for resolving them.

[![Project](https://img.shields.io/badge/Project-Smart%20Student%20Helpdesk-blue)](https://github.com/Techrithm/smart-student-helpdesk)
[![HTML5](https://img.shields.io/badge/HTML5-Markup-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-Styling-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-Frontend-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![PHP](https://img.shields.io/badge/PHP-Backend-777BB4?logo=php&logoColor=white)](https://www.php.net/)
[![MySQL](https://img.shields.io/badge/MySQL-Database-4479A1?logo=mysql&logoColor=white)](https://www.mysql.com/)
[![XAMPP](https://img.shields.io/badge/XAMPP-Local%20Development-FB7A24?logo=apachefriends&logoColor=white)](https://www.apachefriends.org/)

---

## Table of Contents

- [About the Project](#about-the-project)
- [Problem Statement](#problem-statement)
- [Objectives](#objectives)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Database Design](#database-design)
- [User Roles](#user-roles)
- [Installation and Setup](#installation-and-setup)
- [Running the Project](#running-the-project)
- [Demo Accounts](#demo-accounts)
- [Future Enhancements](#future-enhancements)
- [Limitations](#limitations)
- [License](#license)

---

## About the Project

**Smart Student Helpdesk** is a web-based complaint management system developed to make it easier for students to report problems and follow up on their resolution.

Students may face issues related to IT services, computer labs, internet connectivity, or other departmental services. When complaints are handled through informal communication, it can be difficult to track their progress and ensure they reach the appropriate team.

Smart Student Helpdesk provides a central place where students can submit complaints and view their status. IT staff can access complaints according to their permissions, while administrators can manage users, departments, and complaint-related information.

## Problem Statement

Students often report technical and service-related issues through direct communication, email, messaging applications, or manual records. These methods can make it difficult to track complaints, identify pending issues, direct them to the appropriate department, and maintain a history of replies and status changes.

Smart Student Helpdesk addresses these challenges by providing a centralized digital system for submitting, managing, and tracking complaints.

## Objectives

- Provide a central platform for student complaints.
- Allow students to submit complaints and check their status.
- Separate access for students, IT staff, and administrators.
- Restrict complaint access according to user roles and permissions.
- Maintain complaint replies and status history.
- Support anonymous complaint submission where implemented.
- Allow administrators to manage users and departments.
- Store complaint-related information in a structured database.

## Key Features

### User Authentication

- Login and logout
- Session validation
- Role-based access control
- Protected pages and actions
- Password hashing for stored credentials

### Complaint Management

- Submit complaints and provide relevant details
- View complaint status
- Follow up on reported issues
- Access complaint information according to permissions

### Anonymous Complaints

The application includes an anonymous complaint feature. The degree of anonymity depends on how identity information is handled and stored by the application.

### IT Staff Portal

- View complaints permitted by their role
- Review complaint details
- Respond to complaints
- Update complaint status where authorized

### Admin Panel

- Manage user accounts
- Manage departments
- View and manage complaint records
- Handle complaint-related information

### Replies, Status History, and Dark Mode

The database includes tables for complaint replies and status history. The interface also includes a dark mode option.

## Technology Stack

| Technology | Purpose |
|---|---|
| [HTML5](https://developer.mozilla.org/en-US/docs/Web/HTML) | Page structure and content |
| [CSS3](https://developer.mozilla.org/en-US/docs/Web/CSS) | Layout and styling |
| [JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript) | Client-side interactions |
| [PHP](https://www.php.net/) | Server-side processing and database operations |
| [MySQL](https://www.mysql.com/) | Storing users, departments, complaints, and related records |
| [XAMPP](https://www.apachefriends.org/) | Local development environment |
| [Apache](https://httpd.apache.org/) | Serving the PHP application |
| [phpMyAdmin](https://www.phpmyadmin.net/) | Managing and importing the MySQL database |
| [Git](https://git-scm.com/) and [GitHub](https://github.com/) | Version control and source code hosting |

### How the Technologies Work Together

The frontend provides the interface students and staff interact with. JavaScript handles client-side interactions, while PHP processes server-side requests and communicates with MySQL. Apache, through XAMPP, runs the application locally during development.

## System Architecture

```text
Student / IT Staff / Admin
            |
            v
       Web Interface
        HTML + CSS
            |
            v
        JavaScript
   Client-side interactions
            |
            v
        PHP Backend
 Authentication and processing
            |
            v
       MySQL Database
 Users, departments, complaints,
 replies and status history
```

Protected actions should be validated on the server, not only through client-side JavaScript.

## Database Design

The database is named `smart_student_helpdesk` and includes these main tables:

| Table | Purpose |
|---|---|
| `users` | Stores user account details and roles |
| `departments` | Stores department information |
| `complaints` | Stores complaint records |
| `complaint_replies` | Stores replies associated with complaints |
| `status_history` | Records complaint status changes |

The SQL file in the repository can be imported into a local MySQL database to create the tables and load the included sample data.

## User Roles

### Student

- Submit complaints
- View complaint status
- Follow up on complaints
- Use anonymous submission where supported

### IT Staff

- Access complaints permitted by their role
- Review and respond to complaints
- Handle complaint progress according to their permissions

### Administrator

- Manage users and departments
- Access administrative complaint management features
- Maintain helpdesk records

## Installation and Setup

### Requirements

- [XAMPP](https://www.apachefriends.org/)
- [Git](https://git-scm.com/)
- A code editor such as [Visual Studio Code](https://code.visualstudio.com/)
- A web browser

### 1. Clone the Repository

Open a terminal and run:

```bash
git clone https://github.com/Techrithm/smart-student-helpdesk.git
```

The project should be placed inside your XAMPP `htdocs` directory:

```text
C:\xampp\htdocs\smart-student-helpdesk
```

### 2. Start XAMPP

Open the XAMPP Control Panel and start **Apache** and **MySQL**.

### 3. Create and Import the Database

1. Open [phpMyAdmin](http://localhost/phpmyadmin/).
2. Create a database named `smart_student_helpdesk`.
3. Select the database and open the **Import** tab.
4. Select `database/smart_student_helpdesk.sql` from the project folder.
5. Click **Import** or **Go**.

This creates the required tables and loads the sample data included in the SQL file.

### 4. Configure the Database Connection

Locate the PHP database connection file and check that its settings match your local MySQL configuration. A default XAMPP setup commonly uses:

```text
Host: localhost
Username: root
Password: (empty)
Database: smart_student_helpdesk
```

Change these settings if your local MySQL setup uses different credentials. Do not commit real credentials to the repository.

### 5. Run the Application

Open [http://localhost/smart-student-helpdesk/](http://localhost/smart-student-helpdesk/) in your browser.

## Demo Accounts

Use only the sample accounts included with the project. Confirm the credentials in the SQL file before publishing them here.

| Role | Demo email | Password |
|---|---|---|
| Administrator | admin@helpdesk.com | admin123 |
| IT Staff | itstaff@helpdesk.com | staff123 |
| Student | student@helpdesk.com | student123 |

Only publish dummy credentials created specifically for this project. Never publish real user credentials or passwords reused on other services.

## Future Enhancements

Possible improvements for future versions include:

- Email notifications for complaint updates
- Complaint assignment and priority management
- Search, filtering, and pagination
- Dashboard statistics and reporting
- Improved mobile responsiveness
- More detailed complaint analytics
- Automated testing and deployment

These are potential extensions, not claims about the current implementation.

## Limitations

- The setup described here requires a local PHP and MySQL environment.
- The database must be imported before the application can use its data.
- External integrations, such as email notifications, require their own configuration.
- The security and privacy of anonymous complaints depend on the backend implementation and deployment configuration.


## License

This repository is intended for educational and learning purposes. If you want others to reuse, modify, or distribute the code, add an appropriate open-source license to the repository.
