const { Router } = require('express');
const { createProyecto, updateProyecto } = require('../controllers/proyecto');

const router = Router();

router.post('/', createProyecto);
router.put('/:id', updateProyecto);

module.exports = router;
