const router = require('express').Router();
const { auth } = require('../middleware/auth');
const {
  dashboard,
  verificationQueue,
  verifyWorker,
  getConfig,
  updateConfig,
  listDisputes
} = require('../controllers/adminController');

router.get('/dashboard', auth('admin'), dashboard);
router.get('/workers/verification', auth('admin'), verificationQueue);
router.patch('/workers/:id/verify', auth('admin'), verifyWorker);
router.get('/config', auth('admin'), getConfig);
router.patch('/config', auth('admin'), updateConfig);
router.get('/disputes', auth('admin'), listDisputes);

module.exports = router;
