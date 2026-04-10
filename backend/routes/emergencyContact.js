const express = require('express');
const router = express.Router();
const {
  getEmergencyContacts,
  addEmergencyContact,
  deleteEmergencyContact,
  updateEmergencyContact
} = require('../controllers/emergencyContactController');
const { protect } = require('../middleware/auth');

router.get('/', protect, getEmergencyContacts);
router.post('/', protect, addEmergencyContact);
router.delete('/:contactId', protect, deleteEmergencyContact);
router.put('/:contactId', protect, updateEmergencyContact);

module.exports = router;
