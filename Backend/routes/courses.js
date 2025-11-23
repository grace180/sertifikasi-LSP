const express = require('express');
const router = express.Router();
const CoursesController = require('../controllers/CoursesController');

router.get('/', CoursesController.getAll.bind(CoursesController));
router.get('/:id', CoursesController.getById.bind(CoursesController));
router.post('/', CoursesController.create.bind(CoursesController));
router.put('/:id', CoursesController.update.bind(CoursesController));
router.delete('/:id', CoursesController.delete.bind(CoursesController));

module.exports = router;
