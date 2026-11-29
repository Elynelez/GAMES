# English Games Platform

Plataforma inicial que reúne cuatro juegos web bajo un único servidor Express.

## Requisitos
- Node.js 18 o superior
- npm

## Instalar y ejecutar
1. Descomprime el proyecto.
2. Abre una terminal en la carpeta `english-games-platform`.
3. Instala dependencias:

   ```bash
   npm install
   ```

4. Inicia el servidor:

   ```bash
   npm start
   ```

5. Abre en el navegador:

   http://localhost:3000

## Juegos incluidos
- `/games/basta/`
- `/games/impostor/impostor_was_were_project/`
- `/games/monopoly/`
- `/games/quest/`

## Comprobación del servidor
Visita `http://localhost:3000/api/health`.

## Estructura
- `server.js`: servidor Express.
- `public/index.html`: página principal de la plataforma.
- `public/games/`: juegos originales y sus recursos.

## Nota
Esta primera versión centraliza y sirve los juegos. No implementa todavía cuentas de usuario, base de datos, guardado de progreso ni multijugador en tiempo real. Esas funciones se pueden añadir en una siguiente fase.
