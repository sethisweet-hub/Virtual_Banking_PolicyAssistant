const express = require("express");

const router = express.Router();

const upload = require("../middleware/uploadPolicy");

const {
  addPolicy,
  getPolicies,
  updatePolicy,
  deletePolicy
} = require("../controllers/policyController");


// ADD POLICY
router.post(
  "/",
  upload.single("policyFile"),
  addPolicy
);


// GET POLICIES
router.get(
  "/",
  getPolicies
);


// UPDATE POLICY
router.put(
  "/:id",
  upload.single("policyFile"),
  updatePolicy
);


// DELETE POLICY
router.delete(
  "/:id",
  deletePolicy
);


module.exports = router;