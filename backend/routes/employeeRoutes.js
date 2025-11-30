const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');

const auth = require('../middleware/auth');
const {
  addEmployee,
  getEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
} = require('../controllers/employeeController');

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname)),
});
const upload = multer({ storage });

router.post('/', auth, upload.single('profilePic'), addEmployee);
router.get('/', auth, getEmployees);
router.get('/:id', auth, getEmployeeById);
router.put('/:id', auth, upload.single('profilePic'), updateEmployee);
router.delete('/:id', auth, deleteEmployee);

module.exports = router;
