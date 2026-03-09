const { Router } = require('express');
const { getTipos, createTipo, updateTipo } = require('../controllers/tipoProyecto');

const router = Router();

router.get('/', getTipos);
router.post('/', createTipo);
router.put('/:id', updateTipo);

module.exports = router;
