const mongoose = require("mongoose");
const PDFDocument = require("pdfkit");
const ExcelJS = require("exceljs");
const { Parser } = require("json2csv");

// Get MongoDB collections directly.
// This avoids changing your existing User, Policy and ChatHistory models.
const getCollections = () => {
  const db = mongoose.connection.db;

  return {
    users: db.collection("users"),
    policies: db.collection("policies"),
    chats: db.collection("chatHistories"),
  };
};

// ======================================================
// GET REPORT SUMMARY
// ======================================================

const getReportSummary = async (req, res) => {
  try {
    const { users, policies, chats } = getCollections();

    const [
      totalUsers,
      activeUsers,
      inactiveUsers,
      totalPolicies,
      activePolicies,
      inactivePolicies,
      totalChats,
    ] = await Promise.all([
      users.countDocuments(),

      users.countDocuments({
        $or: [
          { isActive: true },
          { status: "Active" },
        ],
      }),

      users.countDocuments({
        $or: [
          { isActive: false },
          { status: "Inactive" },
        ],
      }),

      policies.countDocuments(),

      policies.countDocuments({
        $or: [
          { status: "Active" },
          { isActive: true },
        ],
      }),

      policies.countDocuments({
        $or: [
          { status: "Inactive" },
          { isActive: false },
        ],
      }),

      chats.countDocuments(),
    ]);

    // Count chat messages which have an AI response.
    const answeredChats = await chats.countDocuments({
      $or: [
        { response: { $exists: true, $ne: "" } },
        { aiResponse: { $exists: true, $ne: "" } },
        { assistantResponse: { $exists: true, $ne: "" } },
      ],
    });

    const responseRate =
      totalChats > 0
        ? Math.round((answeredChats / totalChats) * 100)
        : 0;

    res.json({
      success: true,

      summary: {
        totalUsers,
        activeUsers,
        inactiveUsers,

        totalPolicies,
        activePolicies,
        inactivePolicies,

        totalChats,
        answeredChats,

        unansweredChats: Math.max(totalChats - answeredChats, 0),

        aiResponseRate: `${responseRate}%`,
      },
    });
  } catch (error) {
    console.error("REPORT SUMMARY ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Failed to generate report summary",
      error: error.message,
    });
  }
};

// ======================================================
// USER REPORT
// ======================================================

const getUserReport = async (req, res) => {
  try {
    const { users } = getCollections();

    const userData = await users
      .find(
        {},
        {
          projection: {
            password: 0,
          },
        }
      )
      .sort({ createdAt: -1 })
      .toArray();

    res.json({
      success: true,
      data: userData,
    });
  } catch (error) {
    console.error("USER REPORT ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Failed to generate user report",
      error: error.message,
    });
  }
};

// ======================================================
// POLICY REPORT
// ======================================================

const getPolicyReport = async (req, res) => {
  try {
    const { policies } = getCollections();

    const policyData = await policies
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    res.json({
      success: true,
      data: policyData,
    });
  } catch (error) {
    console.error("POLICY REPORT ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Failed to generate policy report",
      error: error.message,
    });
  }
};

// ======================================================
// CHAT REPORT
// ======================================================

const getChatReport = async (req, res) => {
  try {
    const { chats } = getCollections();

    const chatData = await chats
      .find({})
      .sort({ createdAt: -1 })
      .toArray();

    res.json({
      success: true,
      data: chatData,
    });
  } catch (error) {
    console.error("CHAT REPORT ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Failed to generate chat report",
      error: error.message,
    });
  }
};

// ======================================================
// AI PERFORMANCE REPORT
// ======================================================

const getAIPerformanceReport = async (req, res) => {
  try {
    const { chats } = getCollections();

    const totalQuestions = await chats.countDocuments();

    const answeredQuestions = await chats.countDocuments({
      $or: [
        { response: { $exists: true, $ne: "" } },
        { aiResponse: { $exists: true, $ne: "" } },
        { assistantResponse: { $exists: true, $ne: "" } },
      ],
    });

    const unansweredQuestions =
      totalQuestions - answeredQuestions;

    const responseRate =
      totalQuestions > 0
        ? Math.round(
            (answeredQuestions / totalQuestions) * 100
          )
        : 0;

    res.json({
      success: true,

      data: {
        totalQuestions,
        answeredQuestions,
        unansweredQuestions,
        responseRate: `${responseRate}%`,
      },
    });
  } catch (error) {
    console.error("AI REPORT ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Failed to generate AI report",
      error: error.message,
    });
  }
};

// ======================================================
// CSV EXPORT
// ======================================================

const exportCSV = async (req, res) => {
  try {
    const { type } = req.params;
    const { users, policies, chats } = getCollections();

    let data = [];
    let fileName = "system-report.csv";

    if (type === "users") {
      data = await users
        .find(
          {},
          {
            projection: {
              password: 0,
            },
          }
        )
        .toArray();

      fileName = "user-report.csv";
    }

    if (type === "policies") {
      data = await policies.find({}).toArray();
      fileName = "policy-report.csv";
    }

    if (type === "chats") {
      data = await chats.find({}).toArray();
      fileName = "chat-report.csv";
    }

    if (type === "complete") {
      const userData = await users
        .find(
          {},
          {
            projection: {
              password: 0,
            },
          }
        )
        .toArray();

      const policyData = await policies.find({}).toArray();

      const chatData = await chats.find({}).toArray();

      data = [
        ...userData.map((item) => ({
          reportType: "User",
          ...item,
        })),

        ...policyData.map((item) => ({
          reportType: "Policy",
          ...item,
        })),

        ...chatData.map((item) => ({
          reportType: "Chat",
          ...item,
        })),
      ];

      fileName = "complete-system-report.csv";
    }

    if (!data.length) {
      return res.status(404).json({
        success: false,
        message: "No data available",
      });
    }

    // Convert ObjectId and dates to strings
    data = JSON.parse(
      JSON.stringify(data, (key, value) => {
        if (value && typeof value === "object") {
          if (value.$oid) return value.$oid;
          if (value.$date) return value.$date;
        }

        return value;
      })
    );

    const parser = new Parser();
    const csv = parser.parse(data);

    res.header("Content-Type", "text/csv");
    res.attachment(fileName);

    res.send(csv);
  } catch (error) {
    console.error("CSV EXPORT ERROR:", error);

    res.status(500).json({
      success: false,
      message: "CSV export failed",
      error: error.message,
    });
  }
};

// ======================================================
// EXCEL EXPORT
// ======================================================

const exportExcel = async (req, res) => {
  try {
    const { type } = req.params;

    const { users, policies, chats } = getCollections();

    let data = [];
    let sheetName = "Report";
    let fileName = "system-report.xlsx";

    if (type === "users") {
      data = await users
        .find(
          {},
          {
            projection: {
              password: 0,
            },
          }
        )
        .toArray();

      sheetName = "Users";
      fileName = "user-report.xlsx";
    }

    if (type === "policies") {
      data = await policies.find({}).toArray();

      sheetName = "Policies";
      fileName = "policy-report.xlsx";
    }

    if (type === "chats") {
      data = await chats.find({}).toArray();

      sheetName = "Chats";
      fileName = "chat-report.xlsx";
    }

    if (type === "complete") {
      const userData = await users
        .find(
          {},
          {
            projection: {
              password: 0,
            },
          }
        )
        .toArray();

      const policyData = await policies.find({}).toArray();

      const chatData = await chats.find({}).toArray();

      data = [
        ...userData.map((item) => ({
          reportType: "User",
          ...item,
        })),

        ...policyData.map((item) => ({
          reportType: "Policy",
          ...item,
        })),

        ...chatData.map((item) => ({
          reportType: "Chat",
          ...item,
        })),
      ];

      sheetName = "Complete Report";
      fileName = "complete-system-report.xlsx";
    }

    if (!data.length) {
      return res.status(404).json({
        success: false,
        message: "No data available",
      });
    }

    const workbook = new ExcelJS.Workbook();

    const worksheet = workbook.addWorksheet(sheetName);

    // Get all keys
    const keys = [
      ...new Set(
        data.flatMap((item) => Object.keys(item))
      ),
    ].filter((key) => key !== "password");

    worksheet.columns = keys.map((key) => ({
      header: key,
      key,
      width: 25,
    }));

    data.forEach((item) => {
      const row = {};

      keys.forEach((key) => {
        let value = item[key];

        if (value && typeof value === "object") {
          value = JSON.stringify(value);
        }

        row[key] = value;
      });

      worksheet.addRow(row);
    });

    worksheet.getRow(1).font = {
      bold: true,
    };

    worksheet.views = [
      {
        state: "frozen",
        ySplit: 1,
      },
    ];

    res.setHeader(
      "Content-Type",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    );

    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${fileName}"`
    );

    await workbook.xlsx.write(res);

    res.end();
  } catch (error) {
    console.error("EXCEL EXPORT ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Excel export failed",
      error: error.message,
    });
  }
};

// ======================================================
// PDF EXPORT
// ======================================================

const exportPDF = async (req, res) => {
  try {
    const { type } = req.params;

    const { users, policies, chats } = getCollections();

    const totalUsers = await users.countDocuments();
    const activeUsers = await users.countDocuments({
      $or: [
        { isActive: true },
        { status: "Active" },
      ],
    });

    const totalPolicies = await policies.countDocuments();

    const totalChats = await chats.countDocuments();

    const answeredChats = await chats.countDocuments({
      $or: [
        { response: { $exists: true, $ne: "" } },
        { aiResponse: { $exists: true, $ne: "" } },
        { assistantResponse: { $exists: true, $ne: "" } },
      ],
    });

    const responseRate =
      totalChats > 0
        ? Math.round((answeredChats / totalChats) * 100)
        : 0;

    const doc = new PDFDocument({
      margin: 50,
    });

    res.setHeader(
      "Content-Type",
      "application/pdf"
    );

    res.setHeader(
      "Content-Disposition",
      `attachment; filename="${type}-report.pdf"`
    );

    doc.pipe(res);

    // Title
    doc
      .fontSize(24)
      .text("Virtual Banking Assistant", {
        align: "center",
      });

    doc.moveDown();

    doc
      .fontSize(18)
      .text(`${type.toUpperCase()} REPORT`, {
        align: "center",
      });

    doc.moveDown(2);

    doc
      .fontSize(11)
      .text(
        `Generated on: ${new Date().toLocaleString()}`
      );

    doc.moveDown(2);

    // Summary
    doc
      .fontSize(15)
      .text("System Summary");

    doc.moveDown();

    doc
      .fontSize(12)
      .text(`Total Users: ${totalUsers}`)
      .text(`Active Users: ${activeUsers}`)
      .text(`Total Policies: ${totalPolicies}`)
      .text(`Total Chats: ${totalChats}`)
      .text(`Answered Questions: ${answeredChats}`)
      .text(`AI Response Rate: ${responseRate}%`);

    doc.moveDown(2);

    // User report
    if (
      type === "users" ||
      type === "complete"
    ) {
      const userData = await users
        .find(
          {},
          {
            projection: {
              password: 0,
            },
          }
        )
        .toArray();

      doc
        .fontSize(15)
        .text("Users");

      doc.moveDown();

      userData.forEach((user, index) => {
        doc
          .fontSize(10)
          .text(
            `${index + 1}. ${
              user.name || "Unknown"
            } | ${
              user.email || "No email"
            } | Role: ${
              user.role || "user"
            }`
          );
      });

      doc.moveDown();
    }

    // Policy report
    if (
      type === "policies" ||
      type === "complete"
    ) {
      const policyData = await policies
        .find({})
        .toArray();

      doc
        .fontSize(15)
        .text("Policies");

      doc.moveDown();

      policyData.forEach((policy, index) => {
        doc
          .fontSize(10)
          .text(
            `${index + 1}. ${
              policy.title || "Untitled Policy"
            } | Category: ${
              policy.category || "General"
            } | Status: ${
              policy.status || "Active"
            }`
          );
      });

      doc.moveDown();
    }

    // Chat report
    if (
      type === "chats" ||
      type === "complete"
    ) {
      const chatData = await chats
        .find({})
        .sort({ createdAt: -1 })
        .limit(100)
        .toArray();

      doc
        .fontSize(15)
        .text("Recent Chats");

      doc.moveDown();

      chatData.forEach((chat, index) => {
        const question =
          chat.message ||
          chat.question ||
          "Question not available";

        doc
          .fontSize(9)
          .text(
            `${index + 1}. ${String(
              question
            ).substring(0, 150)}`
          );
      });
    }

    doc.end();
  } catch (error) {
    console.error("PDF EXPORT ERROR:", error);

    res.status(500).json({
      success: false,
      message: "PDF export failed",
      error: error.message,
    });
  }
};

module.exports = {
  getReportSummary,
  getUserReport,
  getPolicyReport,
  getChatReport,
  getAIPerformanceReport,
  exportCSV,
  exportExcel,
  exportPDF,
};