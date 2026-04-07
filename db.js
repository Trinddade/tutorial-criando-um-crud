const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", // XAMPP Linux geralmente vazio
  database: "crud_db"
});

db.connect(err => {
  if (err) {
    console.log("Erro:", err);
    return;
  }
  console.log("Conectado ao MySQL!");
});

module.exports = db;