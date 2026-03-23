const mongoose = require('mongoose');

const connectDB = async () => {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    throw new Error('MONGO_URI no está definido en .env');
  }

  await mongoose.connect(mongoUri);

  console.log('?? Conectado a MongoDB');
};

module.exports = connectDB;
