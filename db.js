const mysql = require('mysql');

const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',          // your MySQL username
    password: 'root', // put your MySQL password
    database: 'bookstore'
});

connection.connect(err => {
    if (err) {
        console.error("❌ MySQL Connection Failed:", err);
        return;
    }
    console.log("✅ MySQL Connected Successfully");
});

module.exports = connection;
