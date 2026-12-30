'use strict';

// Assemble et exporte l'application sans ouvrir de port :
// server.js écoute, les tests d'intégration importent cette app.

const express = require('express');
const helmet = require('helmet');
const cors = require('cors');

const errorHandler = require('./Middlewares/error-handler');

const app = express();

app.use(helmet());
app.use(cors({ origin: process.env.CORS_ORIGIN || false }));
app.use(express.json({ limit: '100kb' }));

// Monter ici les routes de l'API, par exemple :
// const resourceRoutes = require('./Routes/resource.routes');
// app.use('/api/resources', resourceRoutes);

// Route inconnue : 404 JSON, jamais la page HTML par défaut.
app.use((req, res) => {
  res.status(404).json({
    error: { code: 'NOT_FOUND', message: 'Ressource introuvable.' },
  });
});

// Middleware d'erreur : toujours en dernier.
app.use(errorHandler);

module.exports = app;
