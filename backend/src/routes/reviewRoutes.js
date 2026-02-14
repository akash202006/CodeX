const router = require('express').Router();
const { auth } = require('../middleware/auth');
const { addReview } = require('../controllers/reviewController');

router.post('/', auth(), addReview);

module.exports = router;
