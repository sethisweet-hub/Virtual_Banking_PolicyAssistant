const UnansweredQuestion = require("../models/UnansweredQuestion");

// ======================================================
// GET ALL UNANSWERED QUESTIONS
// ======================================================

const getUnansweredQuestions = async (req, res) => {
  try {
    const questions =
      await UnansweredQuestion.find()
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
      questions,
    });
  } catch (error) {
    console.error(
      "GET UNANSWERED QUESTIONS ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ======================================================
// RESOLVE QUESTION
// ======================================================

const resolveQuestion = async (req, res) => {
  try {
    const { id } = req.params;

    const {
      adminResponse,
    } = req.body;

    const question =
      await UnansweredQuestion.findById(
        id
      );

    if (!question) {
      return res.status(404).json({
        success: false,
        message:
          "Unanswered question not found.",
      });
    }

    question.status = "Resolved";

    question.adminResponse =
      adminResponse || "";

    question.resolvedAt =
      new Date();

    await question.save();

    res.status(200).json({
      success: true,
      message:
        "Question marked as resolved.",
      question,
    });
  } catch (error) {
    console.error(
      "RESOLVE QUESTION ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ======================================================
// DELETE QUESTION
// ======================================================

const deleteUnansweredQuestion =
  async (req, res) => {
    try {
      const { id } = req.params;

      const question =
        await UnansweredQuestion.findByIdAndDelete(
          id
        );

      if (!question) {
        return res.status(404).json({
          success: false,
          message:
            "Question not found.",
        });
      }

      res.status(200).json({
        success: true,
        message:
          "Question deleted successfully.",
      });
    } catch (error) {
      console.error(
        "DELETE UNANSWERED QUESTION ERROR:",
        error
      );

      res.status(500).json({
        success: false,
        message: error.message,
      });
    }
  };


module.exports = {
  getUnansweredQuestions,
  resolveQuestion,
  deleteUnansweredQuestion,
};