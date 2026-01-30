const express = require('express');
const router = express.Router();
const { createPost, getPosts, applyForPost } = require('../controllers/collaborationController');
const { protect, authorize } = require('../middleware/auth');

router.route('/')
    .get(getPosts)
    .post(protect, authorize('Developer', 'Admin'), createPost);

router.route('/:id/apply').post(protect, applyForPost);

module.exports = router;
