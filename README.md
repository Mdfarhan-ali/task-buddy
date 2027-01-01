# TaskBuddy – To-Do Management Application

TaskBuddy is a full-stack To-Do Management Application that helps users organize and manage their daily tasks. It provides a simple interface to create, view, update, and delete tasks.

The project was developed to gain practical experience in full-stack development, REST API integration, and database operations.

## 🚀 Features

- Create new tasks.
- View the list of tasks.
- Update existing tasks.
- Delete tasks.
- Perform CRUD operations through REST APIs.
- Store task information in a MySQL database.

## 🛠️ Tech Stack

**Frontend**
- React.js
- JavaScript
- HTML
- CSS

**Backend**
- Java 21
- Spring Boot 4.1.1
- Spring Data JPA
- REST APIs

**Database**
- MySQL

**Tools**
- Git
- GitHub
- VS Code
- Maven

## 📂 Project Structure

```text
TaskBuddy/
│
├── taskbuddy-backend/
│   ├── src/
│   └── pom.xml
│
├── taskbuddy-frontend/
│   ├── src/
│   └── package.json
│
└── README.md
```

## ⚙️ Getting Started

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/username/task-buddy.git
```

### 2. Backend Setup

- Open the backend folder.
- Configure your MySQL database connection in `application.properties`.
- Run the Spring Boot application.

### 3. Frontend Setup

Navigate to the frontend directory:

```bash
cd taskbuddy-frontend
```

Install dependencies:

```bash
npm install
```

Start the React application:

```bash
npm run dev
```

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/tasks` | Retrieve all tasks |
| POST | `/tasks` | Create a new task |
| PUT | `/tasks/{id}` | Update a task |
| DELETE | `/tasks/{id}` | Delete a task |

## 🎯 Learning Outcomes

Through this project, I gained practical experience in:

- Building RESTful APIs using Spring Boot.
- Connecting a React frontend with a Java backend.
- Performing CRUD operations using Spring Data JPA.
- Integrating a MySQL database.
- Understanding client-server communication.
- Working with Git and GitHub for version control.

## 👨‍💻 Author

**Your Name**

Java Full Stack Developer | B.Tech Computer Science Graduate

[GitHub](https://github.com/username)

---

*TaskBuddy is a learning project developed to strengthen my full-stack development skills.*