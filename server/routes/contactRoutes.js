const express = require("express");

const router = express.Router();

const {
  createContact,
  getAllContacts,
  updateContactStatus,
  deleteContact,
} = require("../controllers/contactController");


// =====================================================
// USER SEND CONTACT MESSAGE
// =====================================================

router.post(
  "/",
  createContact
);


// =====================================================
// ADMIN GET ALL CONTACT MESSAGES
// =====================================================

router.get(
  "/all",
  getAllContacts
);


// =====================================================
// ADMIN UPDATE CONTACT STATUS
// =====================================================

router.put(
  "/:id/status",
  updateContactStatus
);


// =====================================================
// ADMIN DELETE CONTACT
// =====================================================

router.delete(
  "/:id",
  deleteContact
);


module.exports = router;