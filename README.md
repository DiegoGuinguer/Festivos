# API Festivos Colombia

Proyecto en Express.js con MongoDB que determina si una fecha colombiana es festiva. La arquitectura se organiza en capas para mantener lógica de negocio, rutas y persistencia separadas.

## Estructura clave
- `index.js`: punto de arranque que carga variables de entorno, conecta con MongoDB y levanta el servidor.
- `src/app.js`: configura Express, rutas base y middleware de errores.
- `src/config/db.js`: encapsula la conexión Mongoose reutilizable.
- `src/models/Festivo.js`: esquema de MongoDB que define tipos y fechas de referencia.
- `src/routes/festivoRoutes.js`: mapea el endpoint `GET /api/festivos/:fecha`.
- `src/controllers/festivoController.js`: delega el flujo al servicio y centraliza las respuestas HTTP.
- `src/services/pascuaService.js`: calcula Semana Santa usando la fórmula de Gauss.
- `src/services/festivoService.js`: contiene toda la lógica de validación, combina feriados fijos, Ley Emiliani y festivos móviles de Pascua.
- `src/utils/dateValidator.js`: utilidades para parsear y comparar fechas en formato ISO.
- `scripts/seedFestivos.js`: script para poblar la colección con los festivos tipo 1 y 2.
- `data/festivosSeed.json`: datos de referencia que describe los festivos fijos y movilizados por Ley Emiliani.

## Requisitos previos
1. Instala Node.js 20+ y MongoDB.
2. Clona este proyecto y sitúate en `D:\Examen`.
3. Copia `.env` ajustando `MONGO_URI` si es necesario.

## Instalación y arranque
```bash
npm install       # instala dependencias
npm run seed      # vuelve a poblar los festivos de Ley Emiliani y fijos
npm run dev       # arranca en modo desarrollo (nodemon)
npm start         # ejecuta el servidor en producción
```

## Variables de entorno
- `PORT` (opcional, defecto 3000)
- `MONGO_URI` (cadena de conexión a MongoDB)

## Endpoint principal
```http
GET /api/festivos/:fecha
```
- `:fecha` en formato ISO `YYYY-MM-DD`.

### Respuestas
- Festivo válido:
  ```json
  {
    "fecha": "2023-06-12",
    "festivo": true,
    "nombre": "Corpus Christi",
    "tipo": 4
  }
  ```
- Fecha válida no festiva:
  ```json
  { "fecha": "2023-06-13", "festivo": false, "nombre": null }
  ```
- Fecha inválida:
  ```json
  { "mensaje": "Fecha inválida" }
  ```

## Semántica de festivos
- Tipo 1: festivos fijos (Año nuevo, trabajo, independencia, Boyacá, Inmaculada, Navidad).
- Tipo 2: Ley Emiliani (Epifanía, San José, San Pedro y San Pablo, Asunción) que se trasladan al siguiente lunes.
- Tipo 3: Jueves Santo, Viernes Santo, Domingo de Pascua (calculados con algoritmo de Pascua).
- Tipo 4: Ascensión, Corpus Christi y Sagrado Corazón se obtienen sumando días a Pascua y luego moviendo al lunes.

## Buenas prácticas aplicadas
- Separación por capas (controllers, services, models, routes, config).
- Validaciones centralizadas y errores HTTP bien definidos.
- Async/await y manejo de errores con middleware global.
- Script de seed para mantener datos base replicables.
