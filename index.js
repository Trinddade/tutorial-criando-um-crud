const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/usuarios", (req, res) => {
  const { nome, email } = req.body;
  db.query(
    "INSERT INTO usuarios (nome, email) VALUES (?, ?)",
    [nome, email],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json("Criado!");
    }
  );
});

app.get("/usuarios", (req, res) => {
  db.query("SELECT * FROM usuarios", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

app.put("/usuarios/:id", (req, res) => {
  const { id } = req.params;
  const { nome, email } = req.body;

  db.query(
    "UPDATE usuarios SET nome=?, email=? WHERE id=?",
    [nome, email, id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json("Atualizado!");
    }
  );
});

app.delete("/usuarios/:id", (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM usuarios WHERE id=?",
    [id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json("Deletado!");
    }
  );
});

app.listen(3000, () => {
  console.log("Rodando na porta 3000");
});