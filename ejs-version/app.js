const express = require('express');
const path = require('path');
const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.get('/', (req, res) => {
    res.render('index', { 
        titulo: 'Bienvenidos a los motores de plantilla',
        mensaje: 'Este es un ejemplo usando EJS',
        fecha: new Date().toLocaleDateString()
    });
});

const PORT = process.env.PORT || 3002;
app.listen(PORT, () => console.log(`Servidor EJS en http://localhost:${PORT}`));
