const http = require('http');
const fs = require('fs');
const url = require('url');
const db = require('./db');

function sendJSON(res, data) {
    res.writeHead(200, {'Content-Type': 'application/json'});
    res.end(JSON.stringify(data));
}

const server = http.createServer((req, res) => {
    const parsed = url.parse(req.url, true);

    // 🔐 SIGNUP
    if (parsed.pathname === '/api/signup' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => body += chunk);
        req.on('end', () => {
            const {name, email, password} = JSON.parse(body);
            db.query(
                "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
                [name, email, password],
                err => {
                    if (err) sendJSON(res, {success:false});
                    else sendJSON(res, {success:true});
                }
            );
        });
    }

    // 🔐 LOGIN
    else if (parsed.pathname === '/api/login' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => body += chunk);
        req.on('end', () => {
            const {email, password} = JSON.parse(body);
            db.query(
                "SELECT * FROM users WHERE email=? AND password=?",
                [email, password],
                (err, result) => {
                    if (result.length > 0)
                        sendJSON(res, {success:true, user: result[0]});
                    else
                        sendJSON(res, {success:false});
                }
            );
        });
    }

    // 📚 FETCH BOOKS
    else if (parsed.pathname === '/api/books') {
        db.query("SELECT * FROM books", (err, result) => {
            sendJSON(res, result);
        });
    }

    // 🛒 PLACE ORDER
    else if (parsed.pathname === '/api/order' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => body += chunk);
        req.on('end', () => {
            const {userId, cart} = JSON.parse(body);
            cart.forEach(book => {
                db.query(
                    "INSERT INTO orders (user_id, book_title, price) VALUES (?, ?, ?)",
                    [userId, book.title, book.price]
                );
            });
            sendJSON(res, {success:true});
        });
    }

    // 📜 ORDER HISTORY
    else if (parsed.pathname === '/api/orders') {
        const userId = parsed.query.userId;
        db.query(
            "SELECT * FROM orders WHERE user_id=?",
            [userId],
            (err, result) => sendJSON(res, result)
        );
    }

    // 📄 STATIC FILES
    else {
        let filePath = './public' + (parsed.pathname === '/' ? '/index.html' : parsed.pathname);
        fs.readFile(filePath, (err, content) => {
            if (err) {
                res.writeHead(404);
                res.end("404");
            } else {
                res.writeHead(200);
                res.end(content);
            }
        });
    }
});

server.listen(3000);
