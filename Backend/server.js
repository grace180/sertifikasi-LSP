// const express = require('express');
// const mysql = require('mysql2');
// const cors = require('cors');

// const app = express();
// app.use(express.json());
// app.use(cors());

// // create API
// const db = mysql.createConnection({
//     host: 'localhost',
//     user: 'root',
//     password: '12345',
//     database: 'student_course_db'
// });

// // test route
// app.get('/', (req, res) => {
//     return res.json("From Backend Server");
// });

// // GET all students
// app.get('/students', (req, res) => {
//     const sql = "SELECT * FROM students";
//     db.query(sql, (err, data) => {
//         if (err) return res.json(err);
//         return res.json(data);
//     });
// });

// // CREATE student
// app.post('/students', (req, res) => {
//     const sql = "INSERT INTO students (`full_name`, `email`) VALUES (?)";
//     const values = [   
//         req.body.full_name,
//         req.body.email
//     ];

//     db.query(sql, [values], (err, data) => {
//         if (err) return res.json("Error");
//         return res.json(data);
//     });
// });

// // UPDATE student
// app.put('/students/:id', (req, res) => {
//     const sql = "UPDATE students SET `full_name` = ?, `email` = ? WHERE student_id = ?";
//     const values = [
//         req.body.full_name,
//         req.body.email
//     ];
//     const id = req.params.id;

//     db.query(sql, [...values, id], (err, data) => {
//         if (err) return res.json("Error");
//         return res.json(data);
//     });
// });

// // DELETE student
// app.delete('/students/:id', (req, res) => {
//     const sql = "DELETE FROM students WHERE student_id = ?";
//     const id = req.params.id;

//     db.query(sql, [id], (err, data) => {
//         if (err) return res.json("Error");
//         return res.json(data);
//     });
// });

// app.listen(3001, () => {
//     console.log("Server is running on port 3001");
// });
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// Database Connection Class
class Database {
    constructor() {
        this.connection = mysql.createConnection({
            host: 'localhost',
            user: 'root',
            password: '12345',
            database: 'student_course_db'
        });
    }

    query(sql, params = []) {
        return new Promise((resolve, reject) => {
            this.connection.query(sql, params, (err, results) => {
                if (err) reject(err);
                else resolve(results);
            });
        });
    }
}

// Student Service Class
class StudentService {
    constructor() {
        this.db = new Database();
    }

    async getAllStudents() {
        const sql = "SELECT * FROM students";
        return await this.db.query(sql);
    }

    async createStudent(full_name, email) {
        const sql = "INSERT INTO students (`full_name`, `email`) VALUES (?, ?)";
        return await this.db.query(sql, [full_name, email]);
    }

    async updateStudent(id, full_name, email) {
        const sql = "UPDATE students SET `full_name` = ?, `email` = ? WHERE student_id = ?";
        return await this.db.query(sql, [full_name, email, id]);
    }

    async deleteStudent(id) {
        const sql = "DELETE FROM students WHERE student_id = ?";
        return await this.db.query(sql, [id]);
    }

    async getStudentById(id) {
        const sql = "SELECT * FROM students WHERE student_id = ?";
        const results = await this.db.query(sql, [id]);
        return results[0] || null;
    }
}

const studentService = new StudentService();

// Routes
app.get('/', (req, res) => {
    return res.json("From Backend Server");
});

app.get('/students', async (req, res) => {
    try {
        const students = await studentService.getAllStudents();
        return res.json(students);
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

app.get('/students/:id', async (req, res) => {
    try {
        const student = await studentService.getStudentById(req.params.id);
        if (!student) return res.status(404).json({ error: "Student not found" });
        return res.json(student);
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

app.post('/students', async (req, res) => {
    try {
        const { full_name, email } = req.body;
        const result = await studentService.createStudent(full_name, email);
        return res.json(result);
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

app.put('/students/:id', async (req, res) => {
    try {
        const { full_name, email } = req.body;
        const result = await studentService.updateStudent(req.params.id, full_name, email);
        return res.json(result);
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

app.delete('/students/:id', async (req, res) => {
    try {
        const result = await studentService.deleteStudent(req.params.id);
        return res.json(result);
    } catch (err) {
        return res.status(500).json({ error: err.message });
    }
});

app.listen(3001, () => {
    console.log("Server is running on port 3001");
});