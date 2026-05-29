const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Middleware fundamental para leer los datos del formulario
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ESTA ES LA RUTA QUE EVITA EL ERROR "Cannot POST /login"
app.post('/login', (req, res) => {
    const { usuario, clave } = req.body; // Extrae los datos del formulario
    
    console.log(`Intento de login - Usuario: ${usuario}, Clave: ${clave}`);

    if (usuario === "admin" && clave === "1234") {
        res.send(`<h1>Bienvenido ${usuario}</h1><a href="/">Volver</a>`);
    } else {
        res.send(`<h1>Acceso denegado</h1><a href="/">Reintentar</a>`);
    }
});

// Ruta de contacto/comentarios
app.post('/enviar', (req, res) => {
    const { nombre, apellido, email, comentario } = req.body;
    res.send(`<h1>Gracias ${nombre}</h1><a href="/">Volver</a>`);
});

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
});