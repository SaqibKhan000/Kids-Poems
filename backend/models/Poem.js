const mongoose = require('mongoose');

const poemSchema = mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Please add a title'],
    },
    description: {
      type: String,
      required: [true, 'Please add a description'],
    },
    content: {
      type: String,
      required: [true, 'Please add the poem content'],
    },
    coverImage: {
      type: String,
      default: 'default-poem.jpg',
    },
    audioUrl: {
      type: String,
    },
    category: {
      type: String,
      required: [true, 'Please add a category'],
    },
    ageGroup: {
      type: String,
      enum: ['3-5', '6-8', '9-12', 'all'],
      default: 'all',
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Poem', poemSchema);
