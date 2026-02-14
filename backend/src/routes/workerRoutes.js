const router = require('express').Router();
const { auth } = require('../middleware/auth');
const {
  upsertWorkerProfile,
  toggleOnline,
  nearbyWorkers,
  workerDetail,
  workerEarnings
} = require('../controllers/workerController');

router.get('/nearby', auth(), nearbyWorkers);
router.get('/:id', auth(), workerDetail);
router.post('/profile', auth('worker'), upsertWorkerProfile);
router.patch('/online', auth('worker'), toggleOnline);
router.get('/me/earnings', auth('worker'), workerEarnings);

module.exports = router;
