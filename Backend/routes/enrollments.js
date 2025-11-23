const express = require('express');
const router = express.Router();
const EnrollmentsController = require('../controllers/EnrollmentsController');

router.get('/', EnrollmentsController.getAll.bind(EnrollmentsController));
router.get('/:id', EnrollmentsController.getById.bind(EnrollmentsController));

// relational endpoints
router.get('/student/:studentId', EnrollmentsController.getByStudent.bind(EnrollmentsController));
router.get('/course/:courseId', EnrollmentsController.getByCourse.bind(EnrollmentsController));

router.post('/', EnrollmentsController.create.bind(EnrollmentsController));
router.delete('/:id', EnrollmentsController.delete.bind(EnrollmentsController));

module.exports = router;
