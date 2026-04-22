const User = require('../models/User');
const generateToken = require('../utils/generateToken');

// @desc    Register new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Please add all fields' });
  }

  // Check if user exists
  const userExists = await User.findOne({ email });

  if (userExists) {
    return res.status(400).json({ message: 'User already exists' });
  }

  // Check if first user
  const isFirstUser = (await User.countDocuments({})) === 0;

  // Create user
  const user = await User.create({
    name,
    email,
    password,
    role: isFirstUser ? 'admin' : (role || 'user'),
  });

  if (user) {
    res.status(201).json({
      _id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      savedPoems: user.savedPoems || [],
      token: generateToken(user._id),
    });
  } else {
    res.status(400).json({ message: 'Invalid user data' });
  }
};

// @desc    Authenticate a user
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res) => {
  const { email, password } = req.body;

  // Check for user email
  const user = await User.findOne({ email });

  if (user && (await user.matchPassword(password))) {
    res.json({
      _id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      savedPoems: user.savedPoems || [],
      token: generateToken(user._id),
    });

  } else {
    res.status(401).json({ message: 'Invalid email or password' });
  }
};

// @desc    Get user data
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res) => {
  const user = await User.findById(req.user._id).populate('savedPoems');
  res.status(200).json(user);
};

// @desc    Toggle save poem
// @route   POST /api/auth/save-poem
// @access  Private
const toggleSavePoem = async (req, res) => {
  const { poemId } = req.body;
  const user = await User.findById(req.user._id);

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  const isSaved = user.savedPoems.includes(poemId);

  if (isSaved) {
    user.savedPoems = user.savedPoems.filter((id) => id.toString() !== poemId);
  } else {
    user.savedPoems.push(poemId);
  }

  await user.save();
  res.status(200).json(user.savedPoems);
};

// @desc    Get all saved poems
// @route   GET /api/auth/saved-poems
// @access  Private
const getSavedPoems = async (req, res) => {
  const user = await User.findById(req.user._id).populate('savedPoems');
  res.status(200).json(user.savedPoems);
};

module.exports = {
  registerUser,
  loginUser,
  getMe,
  toggleSavePoem,
  getSavedPoems,
};
