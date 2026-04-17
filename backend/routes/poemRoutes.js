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

const upload = require('../middlewares/uploadMiddleware');

router.route('/').get(getPoems).post(protect, admin, upload.single('coverImage'), createPoem);
router
  .route('/:id')
  .get(getPoemById)
  .put(protect, admin, upload.single('coverImage'), updatePoem)
  .delete(protect, admin, deletePoem);


module.exports = router;
