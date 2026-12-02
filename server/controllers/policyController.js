const Policy = require("../models/Policy");
const extractPdfText = require("../utils/pdfExtractor");

// ==========================
// Add Policy
// ==========================
const addPolicy = async (req, res) => {
  try {
    console.log("========== ADD POLICY ==========");
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);

    const {
      title,
      category,
      keywords,
      description,
      status
    } = req.body;

    if (!title || !category || !description) {
      return res.status(400).json({
        success: false,
        message: "Title, category and description are required"
      });
    }

    let fileName = "";
    let filePath = "";
    let content = "";

    // ==========================
    // Handle Uploaded PDF
    // ==========================
    if (req.file) {
      fileName = req.file.filename;

      filePath = `uploads/policies/${req.file.filename}`;

      const extension =
        req.file.originalname
          .split(".")
          .pop()
          .toLowerCase();

      if (extension === "pdf") {
        try {
          content = await extractPdfText(req.file.path);

          console.log(
            "PDF text extracted successfully"
          );

          console.log(
            "Extracted characters:",
            content.length
          );

        } catch (error) {
          console.error(
            "PDF TEXT EXTRACTION ERROR:",
            error
          );

          content = "";
        }
      }
    }

    // ==========================
    // Create Policy
    // ==========================
    const policy = await Policy.create({
      title: title.trim(),

      category,

      keywords: keywords
        ? keywords
            .split(",")
            .map((keyword) => keyword.trim())
            .filter(Boolean)
        : [],

      description: description.trim(),

      status: status || "Active",

      fileName,

      filePath,

      content
    });

    console.log(
      "Policy saved successfully:",
      policy._id
    );

    res.status(201).json({
      success: true,
      message: "Policy uploaded successfully",
      policy
    });

  } catch (error) {
    console.error(
      "ADD POLICY ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// ==========================
// Get All Policies
// ==========================
const getPolicies = async (req, res) => {
  try {
    const policies = await Policy
      .find()
      .sort({
        createdAt: -1
      });

    res.json({
      success: true,
      policies
    });

  } catch (error) {
    console.error(
      "GET POLICIES ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// ==========================
// Update Policy
// ==========================
const updatePolicy = async (req, res) => {
  try {
    const {
      title,
      category,
      keywords,
      description,
      status
    } = req.body;

    const updateData = {
      title,
      category,

      keywords: keywords
        ? keywords
            .split(",")
            .map((keyword) => keyword.trim())
            .filter(Boolean)
        : [],

      description,
      status
    };

    // ==========================
    // New File
    // ==========================
    if (req.file) {
      updateData.fileName =
        req.file.filename;

      updateData.filePath =
        `uploads/policies/${req.file.filename}`;

      const extension =
        req.file.originalname
          .split(".")
          .pop()
          .toLowerCase();

      if (extension === "pdf") {
        try {
          updateData.content =
            await extractPdfText(
              req.file.path
            );

          console.log(
            "Updated PDF text extracted successfully"
          );

          console.log(
            "Extracted characters:",
            updateData.content.length
          );

        } catch (error) {
          console.error(
            "PDF TEXT EXTRACTION ERROR:",
            error
          );

          updateData.content = "";
        }
      }
    }

    // ==========================
    // Update Database
    // ==========================
    const policy =
      await Policy.findByIdAndUpdate(
        req.params.id,
        updateData,
        {
          new: true,
          runValidators: true
        }
      );

    if (!policy) {
      return res.status(404).json({
        success: false,
        message: "Policy not found"
      });
    }

    res.json({
      success: true,
      message: "Policy updated successfully",
      policy
    });

  } catch (error) {
    console.error(
      "UPDATE POLICY ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


// ==========================
// Delete Policy
// ==========================
const deletePolicy = async (req, res) => {
  try {
    const policy =
      await Policy.findByIdAndDelete(
        req.params.id
      );

    if (!policy) {
      return res.status(404).json({
        success: false,
        message: "Policy not found"
      });
    }

    res.json({
      success: true,
      message: "Policy deleted successfully"
    });

  } catch (error) {
    console.error(
      "DELETE POLICY ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};


module.exports = {
  addPolicy,
  getPolicies,
  updatePolicy,
  deletePolicy
};