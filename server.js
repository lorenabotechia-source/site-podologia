const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const bodyParser = require("body-parser");

const app = express();
const db = new sqlite3.Database("pacientes.db");

app.use(bodyParser.json());
app.use(express.static("public"));

db.run(`
CREATE TABLE IF NOT EXISTS pacientes (
id INTEGER PRIMARY KEY AUTOINCREMENT,
nome TEXT,
endereco TEXT,
telefone TEXT,
nascimento TEXT,
cep TEXT,
profissao TEXT,
esporte TEXT,
medicamento TEXT
)
`);

app.post("/salvar", (req,res)=>{

const p = req.body;

db.run(
`INSERT INTO pacientes
(nome,endereco,telefone,nascimento,cep,profissao,esporte,medicamento)
VALUES (?,?,?,?,?,?,?,?)`,
[
p.nome,
p.endereco,
p.telefone,
p.nascimento,
p.cep,
p.profissao,
p.esporte,
p.medicamento
]
);

res.send("ok");

});

app.listen(3000,()=>{
console.log("Servidor rodando em http://localhost:3000/index.html");
});
