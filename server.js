const http = require('http');

// Función para generar palabra aleatoria (3 a 10 letras)
function palabraAleatoria() {
    const letras = 'abcdefghijklmnopqrstuvwxyz';
    const largo = Math.floor(Math.random() * (10 - 3 + 1)) + 3;
    let palabra = '';

    for (let i = 0; i < largo; i++) {
        palabra += letras.charAt(Math.floor(Math.random() * letras.length));
    }

    return palabra;
}

// Función para generar número aleatorio entre 10 y 50000
function numeroAleatorio() {
    return Math.floor(Math.random() * (50000 - 10 + 1)) + 10;
}

const server = http.createServer((req, res) => {

    const { url, method } = req;

    // =========================
    // ENDPOINT PRINCIPAL "/"
    // =========================
    if (url === '/' && method === 'GET') {

        const ahora = new Date();

        const dias = [
            'Domingo', 'Lunes', 'Martes',
            'Miércoles', 'Jueves', 'Viernes', 'Sábado'
        ];

        const diaNombre = dias[ahora.getDay()];
        const diaNumero = ahora.getDate();
        const mes = ahora.getMonth() + 1;
        const anio = ahora.getFullYear();
        const hora = ahora.getHours();
        const minutos = ahora.getMinutes();
        const segundos = ahora.getSeconds();

        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        res.end(`
        <html>
            <head>
                <meta charset="UTF-8">
                <title>Fecha y Hora del Servidor</title>
            </head>
            <body>
                <h1>Fecha y Hora Actual</h1>
                <p><strong>Día:</strong> ${diaNombre}</p>
                <p><strong>Fecha:</strong> ${diaNumero}/${mes}/${anio}</p>
                <p><strong>Hora:</strong> ${hora}:${minutos}:${segundos}</p>
            </body>
        </html>
        `);

        return;
    }

    // =================================
    // ENDPOINT "/random-data"
    // =================================
    if (url === '/random-data') {

        // GET → palabra aleatoria
        if (method === 'GET') {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(`
                <html>
                    <body>
                        <h1>Palabra aleatoria</h1>
                        <p>${palabraAleatoria()}</p>
                    </body>
                </html>
            `);
            return;
        }

        // PUT → número aleatorio
        if (method === 'PUT') {
            res.writeHead(200, { 'Content-Type': 'text/html' });
            res.end(`
                <html>
                    <body>
                        <h1>Número aleatorio</h1>
                        <p>${numeroAleatorio()}</p>
                    </body>
                </html>
            `);
            return;
        }

        // Otros métodos
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end(`Aún no estoy preparado para responder al método ${method}`);
        return;
    }

    // =========================
    // RUTA NO ENCONTRADA
    // =========================
    res.writeHead(404, { 'Content-Type': 'text/plain' });
    res.end('Ruta no encontrada');
});

// Puerto del servidor
const PORT = 3000;

server.listen(PORT, () => {
    console.log(`Servidor funcionando en http://localhost:${PORT}`);
});
