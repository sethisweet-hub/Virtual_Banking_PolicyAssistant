const Feedback = require("../models/Feedback");

// ======================================================
// ADD FEEDBACK
// ======================================================

const addFeedback = async (req, res) => {
  try {
    const {
      userId,
      chatId,
      rating,
      helpful,
      comment,
    } = req.body;

    if (
      !userId ||
      !chatId ||
      !rating ||
      helpful === undefined
    ) {
      return res.status(400).json({
        success: false,
        message:
          "User ID, Chat ID, rating and helpful status are required.",
      });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({
        success: false,
        message: "Rating must be between 1 and 5.",
      });
    }

    const existingFeedback =
      await Feedback.findOne({
        userId,
        chatId,
      });

    if (existingFeedback) {
      return res.status(400).json({
        success: false,
        message:
          "You have already submitted feedback for this answer.",
      });
    }

    const feedback = await Feedback.create({
      userId,
      chatId,
      rating,
      helpful,
      comment: comment || "",
    });

    res.status(201).json({
      success: true,
      message: "Feedback submitted successfully.",
      feedback,
    });
  } catch (error) {
    console.error(
      "ADD FEEDBACK ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ======================================================
// GET ALL FEEDBACK - ADMIN
// ======================================================

const getAllFeedback = async (req, res) => {
  try {
    const feedback =
      await Feedback.find()
        .populate(
          "userId",
          "name email customerId"
        )
        .populate(
          "chatId",
          "message response createdAt"
        )
        .sort({
          createdAt: -1,
        });

    res.status(200).json({
      success: true,
      feedback,
    });
  } catch (error) {
    console.error(
      "GET FEEDBACK ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ======================================================
// GET FEEDBACK STATISTICS
// ======================================================

const getFeedbackStats = async (req, res) => {
  try {
    const total =
      await Feedback.countDocuments();

    const helpful =
      await Feedback.countDocuments({
        helpful: true,
      });

    const notHelpful =
      await Feedback.countDocuments({
        helpful: false,
      });

    const result =
      await Feedback.aggregate([
        {
          $group: {
            _id: null,
            averageRating: {
              $avg: "$rating",
            },
          },
        },
      ]);

    const averageRating =
      result.length > 0
        ? Number(
            result[0].averageRating.toFixed(1)
          )
        : 0;

    res.status(200).json({
      success: true,
      stats: {
        total,
        helpful,
        notHelpful,
        averageRating,
      },
    });
  } catch (error) {
    console.error(
      "FEEDBACK STATS ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


module.exports = {
  addFeedback,
  getAllFeedback,
  getFeedbackStats,
};