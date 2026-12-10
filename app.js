const express = require('express');
const app = express();

const pagina = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Hola Mundo - DevOps CI/CD</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: "Segoe UI", Roboto, Arial, sans-serif;
      background: linear-gradient(135deg, #0f172a, #312e81 55%, #7c3aed);
      color: #f8fafc;
      padding: 24px;
    }
    .card {
      width: 100%;
      max-width: 560px;
      text-align: center;
      padding: 48px 36px;
      border-radius: 24px;
      background: rgba(255, 255, 255, 0.08);
      border: 1px solid rgba(255, 255, 255, 0.18);
      box-shadow: 0 25px 60px rgba(0, 0, 0, 0.4);
      backdrop-filter: blur(12px);
    }
    .emoji { font-size: 56px; margin-bottom: 12px; }
    h1 {
      font-size: 2.6rem;
      margin-bottom: 8px;
      background: linear-gradient(90deg, #67e8f9, #c4b5fd);
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
    }
    .sub { color: #cbd5e1; margin-bottom: 32px; font-size: 1.05rem; }
    .steps { display: flex; gap: 10px; justify-content: center; flex-wrap: wrap; margin-bottom: 32px; }
    .step {
      padding: 10px 16px;
      border-radius: 999px;
      font-size: 0.9rem;
      font-weight: 600;
      background: rgba(34, 197, 94, 0.18);
      border: 1px solid rgba(34, 197, 94, 0.55);
      color: #bbf7d0;
    }
    .tech { color: #94a3b8; font-size: 0.85rem; line-height: 1.7; }
    .tech strong { color: #e2e8f0; }
    .badge {
      display: inline-block;
      margin-top: 28px;
      padding: 6px 14px;
      border-radius: 8px;
      font-size: 0.8rem;
      background: rgba(0, 0, 0, 0.3);
      color: #a5b4fc;
    }
  </style>
</head>
<body>
  <main class="card">
    <div class="emoji">&#128640;</div>
    <h1>Hola Mundo</h1>
    <p class="sub">Desplegado autom&aacute;ticamente con DevOps CI/CD</p>
    <div class="steps">
      <span class="step">&#10003; Test</span>
      <span class="step">&#10003; Docker Hub</span>
      <span class="step">&#10003; Render</span>
    </div>
    <p class="tech">
      <strong>Node.js</strong> + <strong>Express</strong> &middot;
      <strong>Jest</strong> &middot; <strong>Docker</strong> &middot;
      <strong>GitHub Actions</strong>
    </p>
    <span class="badge">Pr&aacute;ctica final &middot; Devops</span>
  </main>
</body>
</html>`;

app.get('/', (req, res) => {
  res.send(pagina);
});

module.exports = app;
