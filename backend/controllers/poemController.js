const Poem = require('../models/Poem');

// @desc    Get all poems
// @route   GET /api/poems
// @access  Public
const getPoems = async (req, res) => {
  try {
    const poems = await Poem.find().populate('createdBy', 'name');
    res.json(poems);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single poem
// @route   GET /api/poems/:id
// @access  Public
const getPoemById = async (req, res) => {
  try {
    const poem = await Poem.findById(req.params.id).populate('createdBy', 'name');
    if (poem) {
      res.json(poem);
    } else {
      res.status(404).json({ message: 'Poem not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a poem
// @route   POST /api/poems
// @access  Private/Admin
const createPoem = async (req, res) => {
  const { title, description, content, category, ageGroup, coverImage, audioUrl } = req.body;

  try {
    const poem = new Poem({
      title,
      description,
      content,
      category,
      ageGroup,
      coverImage,
      audioUrl,
      createdBy: req.user._id,
    });

    const createdPoem = await poem.save();
    res.status(201).json(createdPoem);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update a poem
// @route   PUT /api/poems/:id
// @access  Private/Admin
const updatePoem = async (req, res) => {
  try {
    const poem = await Poem.findById(req.params.id);

    if (poem) {
      poem.title = req.body.title || poem.title;
      poem.description = req.body.description || poem.description;
      poem.content = req.body.content || poem.content;
      poem.category = req.body.category || poem.category;
      poem.ageGroup = req.body.ageGroup || poem.ageGroup;
      poem.coverImage = req.body.coverImage || poem.coverImage;
      poem.audioUrl = req.body.audioUrl || poem.audioUrl;

      const updatedPoem = await poem.save();
      res.json(updatedPoem);
    } else {
      res.status(404).json({ message: 'Poem not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a poem
// @route   DELETE /api/poems/:id
// @access  Private/Admin
const deletePoem = async (req, res) => {
  try {
    const poem = await Poem.findById(req.params.id);

    if (poem) {
      await poem.deleteOne();
      res.json({ message: 'Poem removed' });
    } else {
      res.status(404).json({ message: 'Poem not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getPoems,
  getPoemById,
  createPoem,
  updatePoem,
  deletePoem,
};
