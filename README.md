# JobTrack – Job Application Tracker

A MERN-stack application for managing job applications in one place.

## Features
- Create, view, update and delete job applications.
- Dashboard summary with total applications and status counts.
- Search by company or job role.
- Filter by application status.
- Form validation and API error handling.
- MongoDB persistence through Mongoose.

## Technologies
React, Vite, JavaScript, CSS, Axios, Node.js, Express.js, MongoDB, Mongoose.

## Architecture
The React client communicates with the Express REST API using Axios. The API validates requests and uses Mongoose models to read and write application records in MongoDB.

```text
jobtrack-mern/
  client/       React + Vite frontend
  server/       Express REST API + Mongoose
```

## Prerequisites
- Node.js 18 or newer
- npm
- MongoDB running locally, or a MongoDB Atlas connection string

## Setup

### 1. Configure the backend
```bash
cd server
npm install
```
Copy `.env.example` to `.env` and set `MONGODB_URI`. The default local value is:
`mongodb://127.0.0.1:27017/jobtrack`

### 2. Start the backend
```bash
npm run dev
```
The API runs at `http://localhost:5000`. Check `http://localhost:5000/api/health`.

### 3. Configure and start the frontend
Open a second terminal:
```bash
cd client
npm install
npm run dev
```
Open the URL printed by Vite, usually `http://localhost:5173`.

## API endpoints
| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/applications` | List applications; supports `search` and `status` query parameters |
| GET | `/api/applications/:id` | Get one application |
| POST | `/api/applications` | Create an application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |
| GET | `/api/health` | API health check |

## Test checklist
1. Create an application with valid company and role values.
2. Try submitting without a company or role; the frontend should block it.
3. Refresh the page and verify that the record remains.
4. Edit the role or status and save.
5. Search by company name and filter by status.
6. Delete a record and verify that it disappears.
7. Stop MongoDB and verify that the UI reports an API/database error rather than silently failing.

## Known limitations
- This assignment version is a single-user local application; authentication and user-specific access control are not included.
- It expects MongoDB to be available.
- Dates are stored as JavaScript dates and displayed in the browser's local timezone.

## Code0 AI development experience
Use the Code0 VS Code extension during your actual development. Keep this section truthful: record the prompts/tasks you really ran, inspect the suggested changes, and verify the results yourself. Example activity log (replace the examples with your real usage):

1. **Understanding the project structure:** Asked Code0 to explain the client/server flow and the application model. Independently checked the imports, routes and model relationships. Outcome: understood the request path from React to MongoDB.
2. **React component development:** Asked Code0 to help structure the application form and application list. Independently tested required fields, edit mode and responsive layout. Outcome: reusable form and list components.
3. **REST API implementation:** Asked Code0 to review CRUD route handlers and Mongoose validation. Independently sent requests and checked HTTP status codes and persisted records. Outcome: working create, read, update and delete APIs.
4. **Debugging and refactoring:** Asked Code0 to help investigate an API or UI issue encountered during development. Independently reproduced the issue, reviewed the proposed fix and retested the affected workflow. Outcome: document the real bug and fix here.
5. **Testing/documentation:** Asked Code0 to suggest edge cases or improve setup documentation. Independently followed the setup from a clean terminal and completed the test checklist. Outcome: clearer setup instructions and verified workflows.

Do not claim a Code0 activity unless you actually performed it. Add screenshots to `docs/screenshots/` and link them here after capturing your running application.

## GitHub submission
Create a public repository named `jobtrack-mern`, then push this project. Add actual screenshots and your real Code0 activity notes before submitting.
