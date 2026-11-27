# Internship Board API

A REST API built using Node.js, Express.js and SQLite to manage internship records.

## Features
- Create internship records
- View all internships
- View a single internship
- Update internship details
- Delete internship records
- Input validation
- Pagination
- SQLite database persistence
- Automatic sample data insertion

## Technologies Used
- Node.js
- Express.js
- SQLite
- better-sqlite3
- Postman

## Installation

1. Clone or download this repository.
2. Open the project folder in VS Code.
3. Install dependencies:

npm install

4. Start the server:

node server.js

## API Base URL

http://localhost:5000

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/internships | Get all internships |
| GET | /api/internships/:id | Get one internship |
| POST | /api/internships | Create an internship |
| PUT | /api/internships/:id | Update an internship |
| DELETE | /api/internships/:id | Delete an internship |

## Pagination

Use query parameters:

/api/internships?page=1&limit=5

## Sample JSON

{
  "title": "Full Stack Developer Intern",
  "company": "ABC Technologies",
  "location": "Coimbatore",
  "type": "Remote",
  "description": "Learning Node.js and Express"
}

## Database

The SQLite database is automatically created when the server starts.

The application creates the internships table and inserts sample records when the database is empty.

## Testing

All API endpoints were tested using Postman.