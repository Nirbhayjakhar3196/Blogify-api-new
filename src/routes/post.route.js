const express = require('express');
const { getAllPosts, getPostById } = require('../controllers/post.controller');

const router = express.Router();

router.get('/', getAllPosts);
router.get('/:id', getPostById);

module.exports = router;
