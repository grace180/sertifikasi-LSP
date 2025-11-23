const express = require('express');
const router = express.Router();
const StudentsController = require('../controllers/StudentsController');

router.get('/', StudentsController.getAll.bind(StudentsController));
router.get('/:id', StudentsController.getById.bind(StudentsController));
router.post('/', StudentsController.create.bind(StudentsController));
router.put('/:id', StudentsController.update.bind(StudentsController));
router.delete('/:id', StudentsController.delete.bind(StudentsController));

module.exports = router;
