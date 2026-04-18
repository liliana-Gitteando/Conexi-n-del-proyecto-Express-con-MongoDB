const express = require('express');
const router = express.Router();
const Post = require('../models/posts');

// GET obtener todos los posts
router.get('/', async (req, res) => {
  try {
    const posts = await Post.find();
    res.json(posts);
  } catch (err) {
    res.status(500).json({ mensaje: err.message });
  }
});

// POST (crear un nuevo post)
router.post('/', async (req, res) => {
  const post = new Post({
    title: req.body.title,
    description: req.body.description
  });

  try {
    const savedPost = await post.save();
    res.json(savedPost);
  } catch (err) {
    res.status(400).json({ mensaje: err.message });
  }
});

module.exports = router;
