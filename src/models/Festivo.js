const { Schema, model } = require('mongoose');

const festivoSchema = new Schema(
  {
    nombre: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    tipo: {
      type: Number,
      required: true,
      enum: [1, 2, 3, 4],
    },
    mes: {
      type: Number,
      min: 1,
      max: 12,
    },
    dia: {
      type: Number,
      min: 1,
      max: 31,
    },
    descripcion: {
      type: String,
      maxlength: 200,
    },
  },
  { timestamps: true }
);

module.exports = model('Festivo', festivoSchema);
