const express = require("express");

const router = express.Router();

const {
  sendChat,
  getChatHistory,
  getAllChats,
} = require("../controllers/chatController");


// ==========================================
// USER - SEND CHAT
// ==========================================
router.post("/send", sendChat);


// ==========================================
// USER - CHAT HISTORY
// ==========================================
router.get("/history/:userId", getChatHistory);


// ==========================================
// ADMIN - GET ALL CHATS
// ==========================================
router.get("/all", getAllChats);


module.exports = router;