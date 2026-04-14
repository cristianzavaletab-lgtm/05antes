const express = require('express');
const path = require('path');
const app = express();

app.set('view engine', 'pug');
app.set('views', path.join(__dirname, 'views'));

app.get('/', (req, res) => {
    res.render('index', { 
        titulo: 'Bienvenidos a los motores de plantilla',
        mensaje: 'Este es un ejemplo usando Pug'
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor Pug en http://localhost:${PORT}`));
