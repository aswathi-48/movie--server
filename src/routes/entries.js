// const express = require('express');
// const router = express.Router();
// const ctrl = require('../controllers/entriesController');

// router.post('/', ctrl.createEntry);
// router.get('/', ctrl.getEntries);
// router.get('/:id', ctrl.getEntry);
// router.patch('/:id', ctrl.updateEntry);
// router.delete('/:id', ctrl.deleteEntry);

// module.exports = router;

const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const ctrl = require('../controllers/entriesController');
const auth = require('../middleware/auth');

// configure multer to store in /uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, '../../uploads')),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname);
    cb(null, Date.now() + '-' + Math.round(Math.random()*1e9) + ext);
  }
});
const upload = multer({ storage });

router.post('/', auth, upload.single('poster'), ctrl.createEntryWithFile); // protected
router.get('/', ctrl.getEntries); // supports search & pagination
router.get('/:id', ctrl.getEntry);
router.patch('/:id', auth, upload.single('poster'), ctrl.updateEntryWithFile); // protected
router.delete('/:id', auth, ctrl.deleteEntry);

module.exports = router;
