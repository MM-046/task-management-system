# Task Management System REST API

A backend REST API built with **Node.js**, **Express.js**, and **MongoDB (Mongoose)** to create, view, update, delete, search, filter, sort, and summarize daily tasks.

## Features
- Full CRUD operations on tasks
- Schema validation & custom error handling middleware
- Filter tasks by `status` (`Pending`, `In Progress`, `Completed`) and `priority` (`Low`, `Medium`, `High`)
- Case-insensitive search by task `title`
- Sort by creation date (`latest`, `oldest`) or `dueDate`
- Task summary statistics endpoint (`/api/tasks/stats`)

## Tech Stack
- Node.js & Express.js
- MongoDB & Mongoose
- dotenv, cors, nodemon
- Postman (for API testing)

## Setup Steps
1. Clone the repository and open the folder in VS Code.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file based on `.env.example` and add your MongoDB Atlas connection string:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_atlas_connection_string
   NODE_ENV=development
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## API Endpoints
| Method | Endpoint | Purpose |
| :--- | :--- | :--- |
| GET | `/` | Check server status |
| POST | `/api/tasks` | Create a new task |
| GET | `/api/tasks` | Retrieve all tasks |
| GET | `/api/tasks/:id` | Retrieve a single task by ID |
| PATCH | `/api/tasks/:id` | Update a task |
| DELETE | `/api/tasks/:id` | Delete a task |
| GET | `/api/tasks?status=Pending` | Filter tasks by status |
| GET | `/api/tasks?priority=High` | Filter tasks by priority |
| GET | `/api/tasks?search=assignment` | Search tasks by title |
| GET | `/api/tasks?sort=latest` | Sort tasks (`latest`, `oldest`, `dueDate`) |
| GET | `/api/tasks/stats` | Retrieve task summary counts |

## Environment Variables
- `PORT` — Server port (default: `5000`)
- `MONGO_URI` — MongoDB connection string
- `NODE_ENV` — Environment mode (`development` or `production`)

## Live Deployment
- **API URL:** *(Add your Render / Railway URL here after deployment)*

## AI Usage Note
AI assistance was used for project scaffolding, code structure review, and debugging guidance. All endpoints and logic were verified and tested locally and with Postman.
