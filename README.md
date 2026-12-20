# JobTrack – Job Application Management System

A full-stack MERN application that helps users manage and track their job applications in one place.

## 1. Project Overview

JobTrack is a job application management system developed using the MERN stack. It helps job seekers organize their applications, monitor application progress, and manage important job-related information.

The application provides a simple dashboard where users can add, view, update, delete, search, and filter their job applications.

## 2. Features

- **Dashboard:** View job application records and status summaries.
- **Add Applications:** Save company name, job role, location, package, application date, status, and notes.
- **Update Applications:** Edit existing application details.
- **Delete Applications:** Remove application records.
- **Search:** Search applications by company name or job role.
- **Status Filter:** Filter applications by Applied, Interview, Selected, or Rejected.
- **Database Storage:** Store application information in MongoDB.
- **Input Validation:** Validate required fields and application details.
- **Error Handling:** Handle API errors and invalid requests.

## 3. Technologies Used

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- Vite

### Backend
- Node.js
- Express.js
- Mongoose
- REST APIs

### Database
- MongoDB Atlas

### Development Tools
- Visual Studio Code
- Git
- GitHub
- Code0 VS Code Extension

## 4. Application Architecture

The application follows a client-server architecture.

```text
             React Frontend
                   |
                   |
              Axios API
                   |
                   |
            Express Server
                   |
                   |
             REST API Routes
                   |
                   |
            Mongoose Models
                   |
                   |
               MongoDB
```

### Architecture Explanation

1. React provides the user interface.
2. Axios sends HTTP requests from the frontend.
3. Express handles API requests.
4. Mongoose manages database operations.
5. MongoDB stores job application information.
6. API responses are returned to the frontend and displayed to the user.

## 5. Project Structure

```text
JobTrack-MERN/
│
├── client/
│   ├── src/
│   │   ├── api.js
│   │   ├── App.jsx
│   │   └── ...
│   ├── package.json
│   └── ...
│
├── server/
│   ├── src/
│   │   ├── models/
│   │   │   └── Application.js
│   │   ├── routes/
│   │   │   └── applicationRoutes.js
│   │   └── server.js
│   ├── package.json
│   └── .env.example
│
├── .gitignore
└── README.md
```

## 6. Installation and Setup

### Prerequisites

Install the following:

- Node.js
- npm
- MongoDB Atlas account
- Git

### Step 1: Clone the repository

```bash
git clone https://github.com/puneeth-areddypalle/JobTrack-MERN.git
cd JobTrack-MERN
```

### Step 2: Install backend dependencies

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Replace the MongoDB URI with your own MongoDB Atlas connection string.

### Step 3: Start the backend

```bash
npm run dev
```

The backend should run on:

```text
http://localhost:5000
```

### Step 4: Install frontend dependencies

Open another terminal:

```bash
cd client
npm install
```

### Step 5: Start the frontend

```bash
npm run dev
```

Open the local Vite URL shown in the terminal, usually:

```text
http://localhost:5173
```

## 7. API Endpoints

Base URL: `http://localhost:5000/api/applications`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/applications` | Get all applications |
| GET | `/applications/:id` | Get an application by ID |
| POST | `/applications` | Create an application |
| PUT | `/applications/:id` | Update an application |
| DELETE | `/applications/:id` | Delete an application |

### Supported Application Statuses

- Applied
- Interview
- Selected
- Rejected

## 8. Testing and Validation

The following application workflows were tested during development:

- Opening the dashboard.
- Adding a new job application.
- Updating an existing application.
- Deleting an application.
- Searching by company name and job role.
- Filtering applications by status.
- Refreshing the page and checking saved records.
- Checking backend API responses and database operations.

## 9. AI Development Experience – Code0

The Code0 VS Code Extension was installed and used during the development process to explore the project workspace and available development assistance.

The following activities describe the actual scope of Code0 usage:

### Activity 1: Project Workspace Discovery
- Used Code0 to locate the local JobTrack repository.
- Checked whether the extension could identify the project structure.
- Independently verified the project folders in VS Code.

### Activity 2: Development Assistance Exploration
- Explored the Code0 agent skills and available development capabilities.
- Identified assistance relevant to software development and repository workflows.
- Independently selected and reviewed the project's implementation.

### Activity 3: Repository Integration Exploration
- Used Code0's available GitHub integration/search capabilities.
- Checked repository discovery and integration options.
- Independently verified the actual local Git repository and GitHub remote.

### Activity 4: Independent Application Verification
- Ran the frontend and backend locally.
- Verified application workflows, API operations, and database connectivity.
- Fixed development environment and dependency issues independently.

**Important:** Code0 was not able to inspect the contents of the local source files during this development session. The implementation and functional verification were therefore completed and checked independently. No Code0-generated code review or code changes are claimed.

## 10. Known Limitations

- The application currently focuses on managing job application records.
- User authentication and multi-user account management are not implemented.
- The application is configured for local development and requires deployment configuration before public hosting.

## 11. Future Improvements

- User authentication and authorization.
- Resume upload and management.
- Job application reminders.
- Application analytics and progress reports.
- Cloud deployment.

## 12. GitHub Repository

**Repository:** https://github.com/puneeth-areddypalle/JobTrack-MERN

## 13. Conclusion

JobTrack demonstrates the development of a full-stack web application using MongoDB, Express.js, React.js, and Node.js. It provides practical CRUD functionality, REST API integration, database management, validation, and a user-friendly interface.

The project helped strengthen my understanding of full-stack development, debugging, API integration, and software development practices.