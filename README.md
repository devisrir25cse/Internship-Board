# Internship Board – Secure Application Integration

A web-based Internship Board application built using Node.js, Express.js, SQLite, HTML, CSS, and JavaScript.

This project allows users to view available internships, search and filter opportunities, and submit internship applications through a secure application form.

## Features

### Frontend
- Display available internships from the API.
- Search and filter internship opportunities.
- Show loading and error messages.
- Retry when loading fails.
- Application submission form.
- Client-side form validation.
- Success and error messages.

### Backend
- REST API for internship management.
- Create, read, update, and delete internship records.
- Application submission and retrieval.
- Server-side input validation.
- Pagination support.
- SQLite database integration.

### Security
- Helmet security headers.
- API rate limiting.
- Parameterized SQL queries.
- JSON request size limit.
- Server-side validation of user inputs.

## Technologies Used

| Technology | Purpose |
|---|---|
| HTML | Frontend structure |
| CSS | Frontend styling |
| JavaScript | Frontend functionality |
| Node.js | Backend runtime |
| Express.js | REST API |
| SQLite | Database |
| better-sqlite3 | Database operations |
| Helmet | Security headers |
| express-rate-limit | API rate limiting |
| Jest | Automated testing |
| Supertest | API testing |

## Project Structure

```text
Internship-Board/
│
├── public/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── tests/
│   └── server.test.js
│
├── server.js
├── schema.sql
├── package.json
├── package-lock.json
├── README.md
├── SECURITY.md
└── TEST-REPORT.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/devisrir25cse/Internship-Board.git
```

### 2. Open the project folder

```bash
cd Internship-Board
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the server

```bash
node server.js
```

### 5. Open the application

Visit:

```text
http://localhost:5000
```

## API Endpoints

### Internship APIs

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/internships` | Get internships |
| GET | `/api/internships/:id` | Get one internship |
| POST | `/api/internships` | Create an internship |
| PUT | `/api/internships/:id` | Update an internship |
| DELETE | `/api/internships/:id` | Delete an internship |

### Application APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/applications` | Submit an application |
| GET | `/api/applications` | View submitted applications |

## Application Request Example

```json
{
  "applicant_name": "Devi",
  "email": "devi@example.com",
  "internship_id": 1,
  "message": "I am interested in this internship."
}
```

## Pagination

Use query parameters to retrieve internship records page by page.

Example:

```text
http://localhost:5000/api/internships?page=1&limit=5
```

## Security Implementation

- Helmet adds security-related HTTP headers.
- Rate limiting restricts excessive API requests.
- Parameterized SQL queries help prevent SQL injection.
- Server-side validation checks submitted application data.
- JSON request size is limited to 10 KB.

## Testing

Run the automated tests using:

```bash
npm test
```

### Test Results

The current Jest test suite contains four passing tests:

1. GET internships should return HTTP 200.
2. GET internships should return data.
3. Invalid internship ID should return HTTP 404.
4. Invalid pagination should return HTTP 400.

**Current result: 4 tests passed, 0 failed.**

## Database

The project uses SQLite with better-sqlite3 for database operations.

The database stores internship and application information.

## Author

**DEVI SRI R**

## Repository

https://github.com/devisrir25cse/Internship-Board