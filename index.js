const express = require("express");

const app = express();
const port = 3000;

//Ruta 1
app.get("/", (req, res) => {
    res.send(`
    <html>
    <head>
      <title>Mi Sitio Web</title>
      <style>
        body { 
          font-family: Arial, sans-serif; 
          max-width: 800px; 
          margin: 50px auto; 
          padding: 20px;
          background-color: #1a1a2e;
          color: #e0e0e0;
        }
        h1 { color: #00d4ff; }
        a { 
          color: #00d4ff; 
          text-decoration: none; 
          margin-right: 15px;
        }
        a:hover { text-decoration: underline; }
        nav { 
          background: #16213e; 
          padding: 15px; 
          border-radius: 8px;
          margin-bottom: 20px;
        }
        .card {
          background: #16213e;
          padding: 20px;
          border-radius: 8px;
          margin: 10px 0;
          border-left: 4px solid #00d4ff;
        }
      </style>
    </head>
    <body>
      <nav>
        <a href="/">Inicio</a>
        <a href="/services">Servicios</a>
        <a href="/team">Equipo</a>
        <a href="/api/info">API Info</a>
      </nav>
      <h1>Bienvenido a Mi Sitio Web</h1>
      <div class="card">
        <h3>Ejercicio 4: Múltiples rutas</h3>
        <p>Este servidor tiene varias rutas. Usa la navegación de arriba para explorar.</p>
      </div>
      <div class="card">
        <h3>Dato</h3>
        <p>Este servidor se reinicia automáticamente gracias a <strong>nodemon</strong>.</p>
        <p>¡Prueba a cambiar este texto, guarda el archivo y recarga el navegador!</p>
      </div>
    </body>
    </html>
  `);
});


app.get("/services", (req, res) => {
    res.send(`
    <html>
    <head>
      <title>Servicios</title>
      <style>
        body { font-family: Arial; max-width: 800px; margin: 50px auto; padding: 20px; background: #1a1a2e; color: #e0e0e0; }
        h1 { color: #00d4ff; }
        a { color: #00d4ff; text-decoration: none; margin-right: 15px; }
        nav { background: #16213e; padding: 15px; border-radius: 8px; margin-bottom: 20px; }
        .service { background: #16213e; padding: 15px; border-radius: 8px; margin: 10px 0; border-left: 4px solid #e94560; }
      </style>
    </head>
    <body>
      <nav>
        <a href="/">Inicio</a>
        <a href="/services">Servicios</a>
        <a href="/team">Equipo</a>
        <a href="/api/info">API Info</a>
      </nav>
      <h1>Nuestros Servicios</h1>
      <div class="service">
        <h3>Desarrollo Web</h3>
        <p>Creamos sitios web modernos con las últimas tecnologías.</p>
      </div>
      <div class="service">
        <h3>Aplicaciones Moviles</h3>
        <p>Apps nativas y multiplataforma para iOS y Android.</p>
      </div>
      <div class="service">
        <h3>APIs REST</h3>
        <p>Backends robustos con Node.js y Express.</p>
      </div>
    </body>
    </html>
  `);
});


app.get("/team", (req, res) => {
    res.send(`
    <html>
    <head>
      <title>Equipo</title>
      <style>
        body { font-family: Arial; max-width: 800px; margin: 50px auto; padding: 20px; background: #1a1a2e; color: #e0e0e0; }
        h1 { color: #00d4ff; }
        a { color: #00d4ff; text-decoration: none; margin-right: 15px; }
        nav { background: #16213e; padding: 15px; border-radius: 8px; margin-bottom: 20px; }
        .member { background: #16213e; padding: 15px; border-radius: 8px; margin: 10px 0; border-left: 4px solid #0f3460; display: flex; align-items: center; gap: 15px; }
        .avatar { font-size: 40px; }
      </style>
    </head>
    <body>
      <nav>
        <a href="/">Inicio</a>
        <a href="/services">Servicios</a>
        <a href="/team">Equipo</a>
        <a href="/api/info">API Info</a>
      </nav>
      <h1>Nuestro Equipo</h1>
      <div class="member">
        <span class="avatar">JR</span>
        <div>
          <h3>José Román</h3>
          <p>Full Stack Developer — Node.js, Express, React</p>
        </div>
      </div>
      <div class="member">
        <span class="avatar">AG</span>
        <div>
          <h3>Ana García</h3>
          <p>UX/UI Designer — Figma, CSS, Animaciones</p>
        </div>
      </div>
      <div class="member">
        <span class="avatar">CL</span>
        <div>
          <h3>Carlos López</h3>
          <p>Backend Engineer — Bases de datos, DevOps</p>
        </div>
      </div>
    </body>
    </html>
  `);
});


//ruta 4 
app.get("/api/info", (req, res) => {
    res.json({
        nombre: "API con express",
        desarrollador: "JR",
        Estudios: "ingenieria"


    });
});

//ruta 5

app.use((req, res) => {
    res.status(404).send(`
    <html>
    <head>
      <title>404 - No encontrado</title>
      <style>
        body { 
          font-family: Arial; 
          text-align: center; 
          padding: 100px; 
          background: #1a1a2e; 
          color: #e0e0e0; 
        }
        h1 { font-size: 80px; color: #e94560; margin: 0; }
        a { color: #00d4ff; }
      </style>
    </head>
    <body>
      <h1>404</h1>
      <h2>Pagina no encontrada</h2>
      <p>La ruta <code>${req.url}</code> no existe en este servidor.</p>
      <br>
      <a href="/">Volver al inicio</a>
    </body>
    </html>
  `);
});



app.listen(port, () => {
    console.log(`El servidor está funcionando en http://localhost:${port}/service`);
});
