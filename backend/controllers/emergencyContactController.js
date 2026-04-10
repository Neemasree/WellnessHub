const User = require('../models/User');

// @GET /api/emergency-contacts
// Get user's emergency contacts
const getEmergencyContacts = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select('emergencyContacts');
    
    res.json({
      success: true,
      contacts: user.emergencyContacts || [],
      count: (user.emergencyContacts || []).length
    });
  } catch (err) {
    console.error('Error fetching emergency contacts:', err);
    res.status(500).json({ success: false, message: 'Error fetching contacts' });
  }
};

// @POST /api/emergency-contacts
// Add new emergency contact
const addEmergencyContact = async (req, res) => {
  try {
    const { name, relationship, phone, email } = req.body;

    // Validation
    if (!name || !phone) {
      return res.status(400).json({ 
        success: false, 
        message: 'Name and phone number are required' 
      });
    }

    // Validate phone format (basic)
    const phoneRegex = /^[\d\s\-\+\(\)]+$/;
    if (!phoneRegex.test(phone)) {
      return res.status(400).json({ 
        success: false, 
        message: 'Invalid phone number format' 
      });
    }

    const user = await User.findById(req.user._id);

    // Check max contacts (e.g., limit to 10)
    if (user.emergencyContacts.length >= 10) {
      return res.status(400).json({ 
        success: false, 
        message: 'Maximum 10 emergency contacts allowed' 
      });
    }

    // Check for duplicates
    const duplicate = user.emergencyContacts.find(
      contact => contact.phone === phone && contact.name.toLowerCase() === name.toLowerCase()
    );
    if (duplicate) {
      return res.status(400).json({ 
        success: false, 
        message: 'This contact already exists' 
      });
    }

    const newContact = {
      name: name.trim(),
      relationship: relationship || 'friend',
      phone: phone.trim(),
      email: email?.trim().toLowerCase() || '',
      addedAt: new Date()
    };

    user.emergencyContacts.push(newContact);
    await user.save();

    res.status(201).json({
      success: true,
      message: 'Emergency contact added successfully',
      contact: newContact,
      totalContacts: user.emergencyContacts.length
    });
  } catch (err) {
    console.error('Error adding emergency contact:', err);
    res.status(500).json({ success: false, message: 'Error adding contact' });
  }
};

// @DELETE /api/emergency-contacts/:contactId
// Delete emergency contact
const deleteEmergencyContact = async (req, res) => {
  try {
    const { contactId } = req.params;
    const userId = req.user._id;

    console.log(`📭 Deleting contact ${contactId} for user ${userId}`);

    const user = await User.findById(userId);
    
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: 'User not found' 
      });
    }

    if (!user.emergencyContacts) {
      user.emergencyContacts = [];
    }

    // Find and remove the contact
    const contactIndex = user.emergencyContacts.findIndex(
      contact => contact._id.toString() === contactId
    );

    if (contactIndex === -1) {
      console.log(`❌ Contact ${contactId} not found in user's contacts`);
      return res.status(404).json({ 
        success: false, 
        message: 'Contact not found' 
      });
    }

    const deletedContact = user.emergencyContacts[contactIndex];
    user.emergencyContacts.splice(contactIndex, 1);
    await user.save();

    console.log(`✅ Contact deleted successfully: ${deletedContact.name}`);

    res.json({
      success: true,
      message: 'Emergency contact removed successfully',
      deletedContact,
      totalContacts: user.emergencyContacts.length
    });
  } catch (err) {
    console.error('❌ Error deleting emergency contact:', err.message);
    res.status(500).json({ success: false, message: 'Error removing contact' });
  }
};

// @PUT /api/emergency-contacts/:contactId
// Update emergency contact
const updateEmergencyContact = async (req, res) => {
  try {
    const { contactId } = req.params;
    const { name, relationship, phone, email } = req.body;

    const user = await User.findById(req.user._id);

    const contact = user.emergencyContacts.find(
      c => c._id.toString() === contactId
    );

    if (!contact) {
      return res.status(404).json({ 
        success: false, 
        message: 'Contact not found' 
      });
    }

    // Update fields if provided
    if (name) contact.name = name.trim();
    if (relationship) contact.relationship = relationship;
    if (phone) contact.phone = phone.trim();
    if (email !== undefined) contact.email = email?.trim().toLowerCase() || '';

    await user.save();

    res.json({
      success: true,
      message: 'Emergency contact updated successfully',
      contact,
      totalContacts: user.emergencyContacts.length
    });
  } catch (err) {
    console.error('Error updating emergency contact:', err);
    res.status(500).json({ success: false, message: 'Error updating contact' });
  }
};

module.exports = {
  getEmergencyContacts,
  addEmergencyContact,
  deleteEmergencyContact,
  updateEmergencyContact
};
