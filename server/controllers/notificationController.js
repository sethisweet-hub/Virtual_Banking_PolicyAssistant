const Notification = require("../models/Notification");
const User = require("../models/User");

// ======================================================
// CREATE NOTIFICATION
// ======================================================

const createNotification = async (req, res) => {
  try {
    const {
      userId,
      title,
      message,
      type,
    } = req.body;

    // ------------------------------------------
    // Validation
    // ------------------------------------------

    if (!title || !message) {
      return res.status(400).json({
        success: false,
        message:
          "Notification title and message are required.",
      });
    }

    // ==================================================
    // SEND TO ALL USERS
    // ==================================================

    if (!userId || userId === "all") {
      const users = await User.find({
        role: "user",
      }).select("_id");

      if (users.length === 0) {
        return res.status(404).json({
          success: false,
          message: "No customers found.",
        });
      }

      const notifications = users.map((user) => ({
        userId: user._id,
        title: title.trim(),
        message: message.trim(),
        type: type || "General",
        createdBy: req.user
          ? req.user.id
          : null,
      }));

      await Notification.insertMany(
        notifications
      );

      return res.status(201).json({
        success: true,
        message:
          `Notification sent to ${users.length} customers.`,
      });
    }

    // ==================================================
    // SEND TO ONE USER
    // ==================================================

    const user = await User.findOne({
      _id: userId,
      role: "user",
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "Customer not found.",
      });
    }

    const notification =
      await Notification.create({
        userId: user._id,
        title: title.trim(),
        message: message.trim(),
        type: type || "General",
        createdBy: req.user
          ? req.user.id
          : null,
      });

    res.status(201).json({
      success: true,
      message:
        "Notification sent successfully.",
      notification,
    });

  } catch (error) {
    console.error(
      "CREATE NOTIFICATION ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ======================================================
// GET ALL NOTIFICATIONS - ADMIN
// ======================================================

const getAllNotifications = async (
  req,
  res
) => {
  try {
    const notifications =
      await Notification.find()
        .populate(
          "userId",
          "name email customerId"
        )
        .sort({
          createdAt: -1,
        });

    res.status(200).json({
      success: true,
      notifications,
    });

  } catch (error) {
    console.error(
      "GET ALL NOTIFICATIONS ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ======================================================
// GET USER NOTIFICATIONS
// ======================================================

const getUserNotifications = async (
  req,
  res
) => {
  try {
    const { userId } = req.params;

    const notifications =
      await Notification.find({
        userId,
      }).sort({
        createdAt: -1,
      });

    res.status(200).json({
      success: true,
      notifications,
    });

  } catch (error) {
    console.error(
      "GET USER NOTIFICATIONS ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ======================================================
// MARK NOTIFICATION AS READ
// ======================================================

const markNotificationAsRead = async (
  req,
  res
) => {
  try {
    const { id } = req.params;

    const notification =
      await Notification.findByIdAndUpdate(
        id,
        {
          isRead: true,
        },
        {
          new: true,
        }
      );

    if (!notification) {
      return res.status(404).json({
        success: false,
        message:
          "Notification not found.",
      });
    }

    res.status(200).json({
      success: true,
      message:
        "Notification marked as read.",
      notification,
    });

  } catch (error) {
    console.error(
      "MARK NOTIFICATION ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ======================================================
// DELETE NOTIFICATION
// ======================================================

const deleteNotification = async (
  req,
  res
) => {
  try {
    const { id } = req.params;

    const notification =
      await Notification.findByIdAndDelete(
        id
      );

    if (!notification) {
      return res.status(404).json({
        success: false,
        message:
          "Notification not found.",
      });
    }

    res.status(200).json({
      success: true,
      message:
        "Notification deleted successfully.",
    });

  } catch (error) {
    console.error(
      "DELETE NOTIFICATION ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ======================================================
// DELETE ALL NOTIFICATIONS
// ======================================================

const deleteAllNotifications = async (
  req,
  res
) => {
  try {
    await Notification.deleteMany({});

    res.status(200).json({
      success: true,
      message:
        "All notifications deleted successfully.",
    });

  } catch (error) {
    console.error(
      "DELETE ALL NOTIFICATIONS ERROR:",
      error
    );

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// ======================================================
// EXPORT
// ======================================================

module.exports = {
  createNotification,
  getAllNotifications,
  getUserNotifications,
  markNotificationAsRead,
  deleteNotification,
  deleteAllNotifications,
};