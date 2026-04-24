const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { verifyToken } = require('../middlewares/authMiddleware');

router.use(verifyToken);

router.get('/stores', userController.getStores);
router.post('/rate', userController.submitRating);

module.exports = router;
