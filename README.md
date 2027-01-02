# TaskBuddy – Full Stack To-Do Management Application

TaskBuddy is a full-stack To-Do Management Application designed to help users organize and manage their daily tasks efficiently.

The application allows users to create, view, update, and delete tasks through a React-based frontend connected to a Java Spring Boot backend.

## 🚀 Features

- Create new tasks.
- View all available tasks.
- Update existing tasks.
- Delete tasks.
- REST API integration.
- MySQL database integration.
- Full-stack client-server communication.

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| Java 21 | Backend programming |
| Spring Boot | Backend framework |
| Spring Data JPA | Database operations |
| React.js | Frontend development |
| JavaScript | Frontend logic |
| MySQL | Database |
| Maven | Backend build tool |
| Git & GitHub | Version control |

## 📁 Project Structure

```text
TaskBuddy/
│
├── taskbuddy-backend/
│   ├── src/
│   └── pom.xml
│
├── taskbuddy-frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

- Java 21 or compatible configured JDK
- Node.js and npm
- MySQL
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/mubarak360/task-buddy.git
cd task-buddy
```

### 2. Backend Setup

- Navigate to the backend directory.
- Configure your MySQL database credentials in `application.properties`.
- Run the Spring Boot application using your IDE or Maven.

### 3. Frontend Setup

Navigate to the frontend directory:

```bash
cd taskbuddy-frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## 🔗 REST API Endpoints

| HTTP Method | Endpoint | Description |
|---|---|---|
| GET | `/tasks` | Retrieve all tasks |
| POST | `/tasks` | Create a task |
| PUT | `/tasks/{id}` | Update a task |
| DELETE | `/tasks/{id}` | Delete a task |

## 📚 Key Learnings

- Building REST APIs using Spring Boot.
- Connecting React with a Spring Boot backend.
- Implementing CRUD operations.
- Integrating MySQL with Spring Data JPA.
- Understanding frontend-backend communication.
- Using Git and GitHub for version control.

## 👨‍💻 Author

**Mubarak Hussain**

Java Full Stack Developer

[GitHub Profile](https://github.com/mubarak360)

---

*Developed as a hands-on full-stack development learning project.*