const router = require('express').Router();
const { auth } = require('../middleware/auth');
const { createBooking, updateBookingStatus, completeBooking, bookingHistory } = require('../controllers/bookingController');

router.post('/', auth('customer'), createBooking);
router.patch('/:id/status', auth(), updateBookingStatus);
router.post('/:id/complete', auth(), completeBooking);
router.get('/history/list', auth(), bookingHistory);

module.exports = router;
