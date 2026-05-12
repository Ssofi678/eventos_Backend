import express from 'express';
import app from "./app";
import dotenv from "dotenv";
import path from 'path';



app.use(express.static('public'));


dotenv.config();

app.use(express.json());
app.get('/', (req, res) => {
  res.send('Servidor funcionando 🚀');
});

const loginRoutes = require('./routes/login').default;
app.use('/api', loginRoutes); 

app.get('/login', (req, res) => {
  res.send(`
    <h2>Login</h2>
    <form method="POST" action="/api/login">
      <input name="username" placeholder="Usuario" />
      <input name="password" type="password" placeholder="Contraseña" />
      <button type="submit">Ingresar</button>
    </form>
  `);
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});

