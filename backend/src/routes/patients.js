const express = require('express');
const authenticate = require('../middlewares/authenticate');
const authorize = require('../middlewares/authorize');
const patientController = require('../controllers/patientController');

const router = express.Router();

router.use(authenticate, authorize('physio'));

router.post('/', patientController.create);
router.get('/', patientController.list);
router.get('/:id', patientController.getOne);
router.put('/:id', patientController.update);
router.delete('/:id', patientController.remove);

module.exports = router;

/*O router.use(authenticate, authorize('physio')) aplica os dois middlewares
 a todas as rotas deste arquivo, então você não repete em cada uma. Só quem
  tem token válido e role = physio passa.*/