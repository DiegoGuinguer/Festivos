const { Router } = require('express');
const { obtenerFestivo } = require('../controllers/festivoController');

const router = Router();

router.get('/:fecha', obtenerFestivo);

module.exports = router;
