const festivoService = require('../services/festivoService');

const obtenerFestivo = async (req, res, next) => {
  try {
    const resultado = await festivoService.validarFecha(req.params.fecha);
    return res.json(resultado);
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  obtenerFestivo,
};
