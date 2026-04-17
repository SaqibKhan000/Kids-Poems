const express = require('express');
const router = express.Router();
const {
  getPoems,
  getPoemById,
  createPoem,
  updatePoem,
  deletePoem,
} = require('../controllers/poemController');
const { protect, admin } = require('../middlewares/authMiddleware');

router.route('/').get(getPoems).post(protect, admin, createPoem);
router
  .route('/:id')
  .get(getPoemById)
  .put(protect, admin, updatePoem)
  .delete(protect, admin, deletePoem);

module.exports = router;
