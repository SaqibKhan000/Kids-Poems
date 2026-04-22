const Poem = require('../models/Poem');
const cloudinary = require('../config/cloudinary');
const { generateAudio } = require('../utils/audioService');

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
  const { title, description, content, category, ageGroup, generateAI } = req.body;
  let { coverImage, audioUrl } = req.body;

  try {
    // 1. Handle Cover Image Upload
    if (req.file) {
      const result = await new Promise((resolve, reject) => {
        const uploadStream = cloudinary.uploader.upload_stream(
          { folder: 'poem_covers' },
          (error, result) => {
            if (error) reject(error);
            else resolve(result.secure_url);
          }
        );
        uploadStream.end(req.file.buffer);
      });
      coverImage = result;
    }

    // 2. Handle AI Audio Generation
    console.log('Generate AI Flag:', generateAI);
    if (generateAI === 'true' || generateAI === true) {
      try {
        console.log('Starting AI Audio generation for:', title);
        audioUrl = await generateAudio(content);
        console.log('AI Audio generated successfully:', audioUrl);
      } catch (error) {
        console.error('Audio generation failed in controller:', error.message);
      }
    }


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
  const { generateAI } = req.body;
  try {
    const poem = await Poem.findById(req.params.id);

    if (poem) {
      // 1. Handle Cover Image Re-upload
      if (req.file) {
        const result = await new Promise((resolve, reject) => {
          const uploadStream = cloudinary.uploader.upload_stream(
            { folder: 'poem_covers' },
            (error, result) => {
              if (error) reject(error);
              else resolve(result.secure_url);
            }
          );
          uploadStream.end(req.file.buffer);
        });
        poem.coverImage = result;
      }

      // 2. Handle AI Audio Generation (if content changed or requested)
      if (generateAI === 'true' || generateAI === true) {
        try {
          poem.audioUrl = await generateAudio(req.body.content || poem.content);
        } catch (error) {
          console.error('Audio generation failed:', error);
        }
      }

      poem.title = req.body.title || poem.title;
      poem.description = req.body.description || poem.description;
      poem.content = req.body.content || poem.content;
      poem.category = req.body.category || poem.category;
      poem.ageGroup = req.body.ageGroup || poem.ageGroup;
      
      // Only update audioUrl from body if we didn't just generate a new one
      if (req.body.audioUrl && !(generateAI === 'true' || generateAI === true)) {
        poem.audioUrl = req.body.audioUrl;
      }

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
