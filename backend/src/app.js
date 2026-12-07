const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
const authRouter = require('./routes/auth');
const patientRouter = require('./routes/patients');

app.get('/health', (req, res) => {
  res.json({status: 'ok'});
});

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
}); 

const pool = require('./config/database');

app.get('/health/db', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT 1 AS ok');
        res.json({status: 'ok', db: rows[0].ok === 1});
    } catch (err) {
        console.error(err);
        res.status(500).json({ status: 'error', message: err.code });
  }
});

const AppError = require('./utils/AppError');
const { notFoundHandler, errorHandler } = require('./middlewares/errorHandler');

app.use(express.json());
// rotas (/health, /health/db) ...
app.use('/auth', authRouter);
app.use('/patients', patientRouter);
// Rota de teste: lança um 404 de propósito
app.get('/test/not-found', (req, res, next) => {
    throw new AppError('Recurso de teste não encontrado', 404, 'NOT_FOUND');
  });

// Estes dois SEMPRE depois de todas as rotas, nesta ordem:
app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => { /* ... */ });