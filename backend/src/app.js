const express = require('express');
const cors = require('cors');
const pool = require('./config/database');
const authRouter = require('./routes/auth');
const patientRouter = require('./routes/patients');
const { notFoundHandler, errorHandler } = require('./middlewares/errorHandler');

const app = express();
const PORT = process.env.PORT || 3000;

// libera o front-end (Vite roda em http://localhost:5173) para chamar esta API
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:5173' }));

app.use(express.json());

// rota raiz: quem abrir o endereço da API no navegador vê que ela está no ar
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'API fisiohomework no ar' });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/health/db', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT 1 AS ok');
    res.json({ status: 'ok', db: rows[0].ok === 1 });
  } catch (err) {
    console.error(err);
    res.status(500).json({ status: 'error', message: err.code });
  }
});

app.use('/auth', authRouter);
app.use('/patients', patientRouter);

// Estes dois sempre por último, nesta ordem
app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});