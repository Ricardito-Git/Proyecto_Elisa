require('dotenv').config();

const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

/* =========================
   🔹 TEST BACKEND
========================= */
app.get('/api/health', (req, res) => {
  res.json({ mensaje: 'Backend funcionando' });
});

/* =========================
   🔹 TEST BASE DE DATOS
========================= */
app.get('/api/test-db', async (req, res) => {
  try {
    const usuarios = await prisma.usuarios.findMany();
    res.json(usuarios);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* =========================
   🔹 LOGIN
========================= */
app.post('/api/login', async (req, res) => {
  try {
    const { username, password } = req.body;

    const user = await prisma.login.findFirst({
      where: {
        username: username,
        passwor: password // 👈 IMPORTANTE (así está en tu BD)
      }
    });

    if (!user) {
      return res.status(401).json({ mensaje: 'Error login' });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

/* =========================
   🔹 INICIAR SERVIDOR
========================= */
app.listen(3000, () => {
  console.log('Servidor en http://localhost:3000');
});