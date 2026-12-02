const Contact = require("../models/Contact");

// =====================================================
// CREATE CONTACT MESSAGE
// =====================================================

const createContact = async (req, res) => {
  try {

    console.log("=================================");
    console.log("CONTACT API CALLED");
    console.log("REQUEST BODY:");
    console.log(req.body);

    const {
      name,
      email,
      subject,
      message,
    } = req.body;

    // ==========================================
    // VALIDATION
    // ==========================================

    if (
      !name ||
      !email ||
      !subject ||
      !message
    ) {

      return res.status(400).json({
        success: false,
        message: "All fields are required.",
      });

    }

    // ==========================================
    // CREATE CONTACT
    // ==========================================

    const contact = await Contact.create({
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
      status: "New",
    });

    console.log(
      "CONTACT MESSAGE SAVED:"
    );

    console.log(contact);

    console.log("=================================");

    // ==========================================
    // SUCCESS RESPONSE
    // ==========================================

    return res.status(201).json({
      success: true,
      message:
        "Your message has been sent successfully.",
      contact,
    });

  } catch (error) {

    console.error(
      "CREATE CONTACT ERROR:"
    );

    console.error(error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};


// =====================================================
// GET ALL CONTACT MESSAGES
// =====================================================

const getAllContacts = async (req, res) => {

  try {

    console.log(
      "========== GET ALL CONTACTS =========="
    );

    const contacts = await Contact.find()
      .sort({
        createdAt: -1,
      });

    return res.status(200).json({
      success: true,
      contacts,
    });

  } catch (error) {

    console.error(
      "GET CONTACTS ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};


// =====================================================
// UPDATE CONTACT STATUS
// =====================================================

const updateContactStatus = async (
  req,
  res
) => {

  try {

    const { id } = req.params;
    const { status } = req.body;

    // ==========================================
    // VALIDATE STATUS
    // ==========================================

    if (
      !status ||
      !["New", "Read", "Resolved"].includes(
        status
      )
    ) {

      return res.status(400).json({
        success: false,
        message: "Invalid contact status.",
      });

    }

    // ==========================================
    // UPDATE
    // ==========================================

    const contact =
      await Contact.findByIdAndUpdate(
        id,
        {
          status,
        },
        {
          new: true,
          runValidators: true,
        }
      );

    if (!contact) {

      return res.status(404).json({
        success: false,
        message:
          "Contact message not found.",
      });

    }

    return res.status(200).json({
      success: true,
      message:
        "Contact status updated successfully.",
      contact,
    });

  } catch (error) {

    console.error(
      "UPDATE CONTACT ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};


// =====================================================
// DELETE CONTACT MESSAGE
// =====================================================

const deleteContact = async (
  req,
  res
) => {

  try {

    const { id } = req.params;

    const contact =
      await Contact.findByIdAndDelete(id);

    if (!contact) {

      return res.status(404).json({
        success: false,
        message:
          "Contact message not found.",
      });

    }

    return res.status(200).json({
      success: true,
      message:
        "Contact message deleted successfully.",
    });

  } catch (error) {

    console.error(
      "DELETE CONTACT ERROR:",
      error
    );

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};


// =====================================================
// EXPORT
// =====================================================

module.exports = {
  createContact,
  getAllContacts,
  updateContactStatus,
  deleteContact,
};