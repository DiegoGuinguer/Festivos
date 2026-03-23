require('dotenv').config();

const app = require('./src/app');
const connectDB = require('./src/config/db');

const PORT = process.env.PORT || 3000;

const iniciarServidor = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`?? API Festivos escuchando en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('?? No se pudo iniciar el servidor', error);
    process.exit(1);
  }
};

iniciarServidor();
