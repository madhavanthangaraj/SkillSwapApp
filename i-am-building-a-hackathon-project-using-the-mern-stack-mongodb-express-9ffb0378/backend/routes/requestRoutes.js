const express = require('express');
const router = express.Router();
const { sendRequest, getRequests, updateRequest } = require('../controllers/requestController');
const { protect } = require('../middleware/auth');

router.post('/', protect, sendRequest);
router.get('/', protect, getRequests);
router.put('/:id', protect, updateRequest);

module.exports = router;
