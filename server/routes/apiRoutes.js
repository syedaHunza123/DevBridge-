const express = require('express');
const router = express.Router();
const { publishApi, getApis, getApiById, createApiReview } = require('../controllers/apiController');
const { protect, authorize } = require('../middleware/auth');

router.route('/')
    .get(getApis)
    .post(protect, authorize('Developer', 'Admin'), publishApi);

router.route('/:id').get(getApiById);
router.route('/:id/reviews').post(protect, createApiReview);

module.exports = router;
