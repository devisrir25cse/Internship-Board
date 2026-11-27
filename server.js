const express = require("express");
const Database = require("better-sqlite3");

const app = express();
const PORT = 5000;

app.use(express.json());

// Database connection
const db = new Database("internships.db");

// Create table
db.exec(`
    CREATE TABLE IF NOT EXISTS internships (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        company TEXT NOT NULL,
        location TEXT NOT NULL,
        type TEXT NOT NULL,
        description TEXT,
        status TEXT DEFAULT 'Open'
    )
`);

// Insert sample records
const count = db.prepare(
    "SELECT COUNT(*) AS total FROM internships"
).get();

if (count.total === 0) {
    const insert = db.prepare(`
        INSERT INTO internships
        (title, company, location, type, description, status)
        VALUES (?, ?, ?, ?, ?, ?)
    `);

    insert.run(
        "Web Developer Intern",
        "Tech Solutions",
        "Coimbatore",
        "Remote",
        "Frontend development internship",
        "Open"
    );

    insert.run(
        "Java Developer Intern",
        "Code Academy",
        "Chennai",
        "On-site",
        "Java programming internship",
        "Open"
    );
}

// Input validation
function validate(data) {
    const { title, company, location, type } = data;

    if (!title || !company || !location || !type) {
        return "Title, company, location and type are required";
    }

    if (typeof title !== "string" ||
        typeof company !== "string" ||
        typeof location !== "string" ||
        typeof type !== "string") {
        return "All required fields must be strings";
    }

    return null;
}

// GET - List internships with pagination
app.get("/api/internships", (req, res) => {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 5;

    if (!Number.isInteger(page) || !Number.isInteger(limit) ||
        page < 1 || limit < 1 || limit > 100) {
        return res.status(400).json({
            success: false,
            message: "Invalid page or limit"
        });
    }

    const offset = (page - 1) * limit;

    const internships = db.prepare(`
        SELECT * FROM internships
        LIMIT ? OFFSET ?
    `).all(limit, offset);

    const total = db.prepare(
        "SELECT COUNT(*) AS total FROM internships"
    ).get().total;

    res.status(200).json({
        success: true,
        page,
        limit,
        total,
        data: internships
    });
});

// GET - Single internship
app.get("/api/internships/:id", (req, res) => {
    const internship = db.prepare(
        "SELECT * FROM internships WHERE id = ?"
    ).get(req.params.id);

    if (!internship) {
        return res.status(404).json({
            success: false,
            message: "Internship not found"
        });
    }

    res.status(200).json({
        success: true,
        data: internship
    });
});

// POST - Create internship
app.post("/api/internships", (req, res) => {
    const error = validate(req.body);

    if (error) {
        return res.status(400).json({
            success: false,
            message: error
        });
    }

    const { title, company, location, type, description } = req.body;

    const result = db.prepare(`
        INSERT INTO internships
        (title, company, location, type, description)
        VALUES (?, ?, ?, ?, ?)
    `).run(title, company, location, type, description || "");

    const newInternship = db.prepare(
        "SELECT * FROM internships WHERE id = ?"
    ).get(result.lastInsertRowid);

    res.status(201).json({
        success: true,
        message: "Internship created successfully",
        data: newInternship
    });
});

// PUT - Update internship
app.put("/api/internships/:id", (req, res) => {
    const error = validate(req.body);

    if (error) {
        return res.status(400).json({
            success: false,
            message: error
        });
    }

    const { title, company, location, type, description, status } = req.body;

    const result = db.prepare(`
        UPDATE internships
        SET title = ?, company = ?, location = ?,
            type = ?, description = ?, status = ?
        WHERE id = ?
    `).run(
        title, company, location, type,
        description || "", status || "Open",
        req.params.id
    );

    if (result.changes === 0) {
        return res.status(404).json({
            success: false,
            message: "Internship not found"
        });
    }

    res.status(200).json({
        success: true,
        message: "Internship updated successfully"
    });
});

// DELETE - Delete internship
app.delete("/api/internships/:id", (req, res) => {
    const result = db.prepare(
        "DELETE FROM internships WHERE id = ?"
    ).run(req.params.id);

    if (result.changes === 0) {
        return res.status(404).json({
            success: false,
            message: "Internship not found"
        });
    }

    res.status(200).json({
        success: true,
        message: "Internship deleted successfully"
    });
});

// Handle invalid routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});