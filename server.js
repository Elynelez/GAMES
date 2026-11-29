const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const publicDirectory = path.join(__dirname, "public");

// Servir la página principal y todos los juegos/archivos estáticos.
app.use(express.static(publicDirectory));

// Comprobación sencilla para saber si el servidor está activo.
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "English Games Platform está funcionando."
  });
});

// Ruta de respaldo: cualquier ruta desconocida vuelve al inicio.
app.use((req, res) => {
  res.sendFile(path.join(publicDirectory, "index.html"));
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`\nEnglish Games Platform está disponible en:`);
  console.log(`http://localhost:${PORT}\n`);
});
