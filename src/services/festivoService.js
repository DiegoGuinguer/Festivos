const Festivo = require('../models/Festivo');
const { calcularSemanaSanta } = require('./pascuaService');
const {
  isValidDateString,
  createDate,
  toIsoDate,
  addDays,
  moveToNextMonday,
  isSameDay,
} = require('../utils/dateValidator');

class FestivoService {
  constructor() {
    this.definiciones = null;
  }

  async cargarDefiniciones() {
    if (this.definiciones) {
      return;
    }

    this.definiciones = await Festivo.find({ tipo: { $in: [1, 2] } }).lean();
  }

  async validarFecha(fecha) {
    if (!isValidDateString(fecha)) {
      const error = new Error('Fecha invalida');
      error.statusCode = 400;
      throw error;
    }

    const [year, month, day] = fecha.split('-').map(Number);
    const fechaObjeto = createDate(year, month, day);

    await this.cargarDefiniciones();

    const definicion = this.buscarFestivoEnDefiniciones(fechaObjeto, year);
    if (definicion) {
      return {
        fecha,
        festivo: true,
        nombre: definicion.nombre,
        tipo: definicion.tipo,
      };
    }

    const resultadoSemanaSanta = this.checarSemanaSanta(fechaObjeto, year);
    if (resultadoSemanaSanta) {
      return resultadoSemanaSanta;
    }

    const resultadoPascuaEmiliani = this.checarPascuaConLey(fechaObjeto, year);
    if (resultadoPascuaEmiliani) {
      return resultadoPascuaEmiliani;
    }

    return { fecha, festivo: false, nombre: null };
  }

  buscarFestivoEnDefiniciones(fecha, year) {
    for (const definicion of this.definiciones) {
      if (!definicion.dia || !definicion.mes) {
        continue;
      }

      const fechaBase = createDate(year, definicion.mes, definicion.dia);
      const observancia =
        definicion.tipo === 2 ? moveToNextMonday(fechaBase) : fechaBase;

      if (isSameDay(observancia, fecha)) {
        return definicion;
      }
    }

    return null;
  }

  checarSemanaSanta(fecha, year) {
    const { juevesSanto, viernesSanto, domingoPascua } = calcularSemanaSanta(year);

    const casos = [
      { nombre: 'Jueves Santo', fecha: juevesSanto },
      { nombre: 'Viernes Santo', fecha: viernesSanto },
      { nombre: 'Domingo de Pascua', fecha: domingoPascua },
    ];

    for (const caso of casos) {
      if (isSameDay(caso.fecha, fecha)) {
        return {
          fecha: toIsoDate(fecha),
          festivo: true,
          nombre: caso.nombre,
          tipo: 3,
        };
      }
    }

    return null;
  }

  checarPascuaConLey(fecha, year) {
    const { domingoPascua } = calcularSemanaSanta(year);
    const reglas = [
      { nombre: 'Ascensión del Señor', dias: 40 },
      { nombre: 'Corpus Christi', dias: 61 },
      { nombre: 'Sagrado Corazón', dias: 68 },
    ];

    for (const regla of reglas) {
      const base = addDays(domingoPascua, regla.dias);
      const observancia = moveToNextMonday(base);

      if (isSameDay(observancia, fecha)) {
        return {
          fecha: toIsoDate(fecha),
          festivo: true,
          nombre: regla.nombre,
          tipo: 4,
        };
      }
    }

    return null;
  }
}

module.exports = new FestivoService();
