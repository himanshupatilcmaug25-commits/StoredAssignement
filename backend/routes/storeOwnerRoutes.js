const express = require('express');
const router = express.Router();
const storeOwnerController = require('../controllers/storeOwnerController');
const { verifyToken, isStoreOwner } = require('../middlewares/authMiddleware');

router.use(verifyToken, isStoreOwner);

router.get('/dashboard', storeOwnerController.getDashboard);

module.exports = router;
