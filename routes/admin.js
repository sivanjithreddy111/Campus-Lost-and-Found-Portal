const router = require("express").Router();
const Item = require("../models/Item");
const Claim = require("../models/Claim");
const User = require("../models/User");
const { auth, adminOnly } = require("../middleware/auth");

router.use(auth, adminOnly);
router.get("/stats", async (req, res) => {
  const [users, items, lost, found, pendingClaims, returned] = await Promise.all([
    User.countDocuments(), Item.countDocuments(), Item.countDocuments({ type: "lost" }),
    Item.countDocuments({ type: "found" }), Claim.countDocuments({ status: "pending" }),
    Item.countDocuments({ status: "returned" })
  ]);
  res.json({ users, items, lost, found, pendingClaims, returned });
});
router.get("/items", async (req, res) => res.json(await Item.find().populate("postedBy", "name email").sort({ createdAt: -1 })));
router.get("/claims", async (req, res) => res.json(await Claim.find().populate("item").populate("claimant", "name email").sort({ createdAt: -1 })));
module.exports = router;
