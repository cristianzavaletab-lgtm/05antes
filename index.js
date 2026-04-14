const express = require('express');
const path = require('path');
const pug = require('pug');
const hbs = require('hbs');
const ejs = require('ejs');
const fs = require('fs');

const app = express();

// ─── Datos compartidos ───────────────────────────────────────────
const dataPug = {
    titulo: 'Bienvenidos a los motores de plantilla',
    mensaje: 'Este es un ejemplo usando Pug'
};
const dataHbs = {
    titulo: 'Bienvenidos a los motores de plantilla',
    mensaje: 'Este es un ejemplo usando Handlebars'
};
const dataEjs = {
    titulo: 'Bienvenidos a los motores de plantilla',
    mensaje: 'Este es un ejemplo usando EJS',
    fecha: new Date().toLocaleDateString()
};

// ─── Ruta principal: Hub de navegación ───────────────────────────
app.get('/', (req, res) => {
    res.send(`
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Motores de Plantilla - Hub</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&display=swap" rel="stylesheet">
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
            font-family: 'Inter', sans-serif;
            min-height: 100vh;
            background: linear-gradient(135deg, #0f0c29 0%, #302b63 50%, #24243e 100%);
            color: white;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            padding: 40px 20px;
        }
        h1 {
            font-size: 2.8em;
            font-weight: 800;
            text-align: center;
            margin-bottom: 10px;
            background: linear-gradient(135deg, #667eea, #f093fb, #4facfe);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            animation: fadeInDown 0.8s ease;
        }
        .subtitle {
            font-size: 1.1em;
            opacity: 0.7;
            margin-bottom: 50px;
            text-align: center;
            animation: fadeInDown 1s ease;
        }
        .cards {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 30px;
            max-width: 1000px;
            width: 100%;
        }
        .card {
            background: rgba(255,255,255,0.06);
            border: 1px solid rgba(255,255,255,0.1);
            border-radius: 20px;
            padding: 40px 30px;
            text-align: center;
            backdrop-filter: blur(20px);
            transition: all 0.4s ease;
            cursor: pointer;
            text-decoration: none;
            color: white;
            display: block;
            animation: fadeInUp 0.6s ease both;
        }
        .card:nth-child(1) { animation-delay: 0.1s; }
        .card:nth-child(2) { animation-delay: 0.25s; }
        .card:nth-child(3) { animation-delay: 0.4s; }
        .card:hover {
            transform: translateY(-8px) scale(1.02);
            background: rgba(255,255,255,0.12);
            box-shadow: 0 20px 60px rgba(0,0,0,0.3);
        }
        .card-icon {
            font-size: 3em;
            margin-bottom: 15px;
        }
        .card h2 {
            font-size: 1.6em;
            font-weight: 700;
            margin-bottom: 8px;
        }
        .card .ext {
            font-size: 0.9em;
            opacity: 0.5;
            margin-bottom: 15px;
            font-family: monospace;
        }
        .card p {
            font-size: 0.95em;
            opacity: 0.75;
            line-height: 1.5;
        }
        .card.pug-card:hover { border-color: #667eea; box-shadow: 0 20px 60px rgba(102,126,234,0.2); }
        .card.hbs-card:hover { border-color: #f093fb; box-shadow: 0 20px 60px rgba(240,147,251,0.2); }
        .card.ejs-card:hover { border-color: #4facfe; box-shadow: 0 20px 60px rgba(79,172,254,0.2); }
        .badge {
            display: inline-block;
            padding: 6px 16px;
            border-radius: 20px;
            font-size: 0.8em;
            font-weight: 600;
            margin-top: 18px;
        }
        .pug-card .badge { background: rgba(102,126,234,0.3); color: #a8b8ff; }
        .hbs-card .badge { background: rgba(240,147,251,0.3); color: #f5c0ff; }
        .ejs-card .badge { background: rgba(79,172,254,0.3); color: #a8d8ff; }

        .table-section {
            max-width: 1000px;
            width: 100%;
            margin-top: 60px;
            animation: fadeInUp 0.8s ease 0.5s both;
        }
        .table-section h3 {
            font-size: 1.3em;
            margin-bottom: 20px;
            text-align: center;
            opacity: 0.8;
        }
        table {
            width: 100%;
            border-collapse: collapse;
            background: rgba(255,255,255,0.05);
            border-radius: 12px;
            overflow: hidden;
        }
        th, td {
            padding: 14px 20px;
            text-align: left;
            border-bottom: 1px solid rgba(255,255,255,0.06);
        }
        th {
            background: rgba(255,255,255,0.08);
            font-weight: 600;
            font-size: 0.9em;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            opacity: 0.7;
        }
        td { font-size: 0.95em; opacity: 0.85; }
        td code {
            background: rgba(255,255,255,0.1);
            padding: 2px 8px;
            border-radius: 4px;
            font-size: 0.9em;
        }

        @keyframes fadeInDown {
            from { opacity: 0; transform: translateY(-30px); }
            to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
        }
    </style>
</head>
<body>
    <h1>🚀 Motores de Plantilla</h1>
    <p class="subtitle">Selecciona un motor de plantillas para ver su demo</p>

    <div class="cards">
        <a href="/pug" class="card pug-card">
            <div class="card-icon">🐶</div>
            <h2>Pug</h2>
            <div class="ext">.pug</div>
            <p>Sintaxis minimalista basada en indentación. Antes conocido como Jade.</p>
            <span class="badge">Puerto 3000</span>
        </a>
        <a href="/hbs" class="card hbs-card">
            <div class="card-icon">🔧</div>
            <h2>Handlebars</h2>
            <div class="ext">.hbs</div>
            <p>Lógica mínima con helpers. HTML estándar con expresiones {{}}.</p>
            <span class="badge">Puerto 3001</span>
        </a>
        <a href="/ejs" class="card ejs-card">
            <div class="card-icon">⚡</div>
            <h2>EJS</h2>
            <div class="ext">.ejs</div>
            <p>HTML puro con JavaScript embebido. Curva de aprendizaje baja.</p>
            <span class="badge">Puerto 3002</span>
        </a>
    </div>

    <div class="table-section">
        <h3>📊 Comparativa de Sintaxis</h3>
        <table>
            <thead>
                <tr>
                    <th>Característica</th>
                    <th>Pug</th>
                    <th>HBS</th>
                    <th>EJS</th>
                </tr>
            </thead>
            <tbody>
                <tr>
                    <td>HTML</td>
                    <td>No usa tags de cierre</td>
                    <td>HTML estándar</td>
                    <td>HTML estándar</td>
                </tr>
                <tr>
                    <td>Variables</td>
                    <td><code>= variable</code></td>
                    <td><code>{{variable}}</code></td>
                    <td><code>&lt;%= variable %&gt;</code></td>
                </tr>
                <tr>
                    <td>Lógica</td>
                    <td>Indentación</td>
                    <td>Helpers limitados</td>
                    <td><code>&lt;% %&gt;</code> para JS</td>
                </tr>
                <tr>
                    <td>Curva</td>
                    <td>Alta (nueva sintaxis)</td>
                    <td>Media</td>
                    <td>Baja (HTML+JS)</td>
                </tr>
            </tbody>
        </table>
    </div>
</body>
</html>
    `);
});

// ─── Ruta PUG ────────────────────────────────────────────────────
app.get('/pug', (req, res) => {
    const pugFile = path.join(__dirname, 'pug-version', 'views', 'index.pug');
    const html = pug.renderFile(pugFile, dataPug);
    res.send(html);
});

// ─── Ruta HBS ────────────────────────────────────────────────────
app.get('/hbs', (req, res) => {
    const hbsFile = path.join(__dirname, 'hbs-version', 'views', 'index.hbs');
    const template = fs.readFileSync(hbsFile, 'utf-8');
    const handlebars = require('hbs').handlebars;
    const compiledTemplate = handlebars.compile(template);
    const html = compiledTemplate(dataHbs);
    res.send(html);
});

// ─── Ruta EJS ────────────────────────────────────────────────────
app.get('/ejs', (req, res) => {
    const ejsFile = path.join(__dirname, 'ejs-version', 'views', 'index.ejs');
    ejs.renderFile(ejsFile, dataEjs, (err, html) => {
        if (err) {
            return res.status(500).send('Error renderizando EJS: ' + err.message);
        }
        res.send(html);
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`\n🚀 Servidor unificado corriendo en http://localhost:${PORT}`);
    console.log(`   ├── Hub:        http://localhost:${PORT}/`);
    console.log(`   ├── Pug:        http://localhost:${PORT}/pug`);
    console.log(`   ├── Handlebars: http://localhost:${PORT}/hbs`);
    console.log(`   └── EJS:        http://localhost:${PORT}/ejs\n`);
});
