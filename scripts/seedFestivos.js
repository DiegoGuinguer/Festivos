require('dotenv').config();

const fs = require('fs');
const path = require('path');

const connectDB = require('../src/config/db');
const Festivo = require('../src/models/Festivo');

const seedFestivos = async () => {
  await connectDB();

  const archivo = path.resolve(__dirname, '../data/festivosSeed.json');
  const contenido = fs.readFileSync(archivo, 'utf-8');
  const festivos = JSON.parse(contenido);

  await Festivo.deleteMany({});
  await Festivo.insertMany(festivos);

  console.log('? Festivos de referencia sembrados en MongoDB');
  process.exit(0);
};

seedFestivos().catch((error) => {
  console.error('Error al sembrar festivos', error);
  process.exit(1);
});
