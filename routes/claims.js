const router = require("express").Router();
const Claim = require("../models/Claim");
const Item = require("../models/Item");
const { auth } = require("../middleware/auth");

router.post("/", auth, async (req, res) => {
  try {
    const { itemId, message } = req.body;
    if (!itemId || !message) return res.status(400).json({ message: "Item and claim message are required." });
    const item = await Item.findById(itemId);
    if (!item) return res.status(404).json({ message: "Item not found." });
    if (String(item.postedBy) === String(req.user._id)) return res.status(400).json({ message: "You cannot claim your own listing." });
    if (item.status !== "open") return res.status(400).json({ message: "This listing is no longer open for claims." });
    const duplicate = await Claim.findOne({ item: itemId, claimant: req.user._id, status: "pending" });
    if (duplicate) return res.status(409).json({ message: "You already submitted a pending claim." });
    const claim = await Claim.create({ item: itemId, claimant: req.user._id, message });
    res.status(201).json(claim);
  } catch (err) { res.status(400).json({ message: "Claim could not be submitted.", error: err.message }); }
});

router.get("/mine", auth, async (req, res) => {
  const claims = await Claim.find({ claimant: req.user._id }).populate("item").sort({ createdAt: -1 });
  res.json(claims);
});

router.get("/for-my-items", auth, async (req, res) => {
  const myItems = await Item.find({ postedBy: req.user._id }).select("_id");
  const claims = await Claim.find({ item: { $in: myItems.map(i => i._id) } })
    .populate("item").populate("claimant", "name email").sort({ createdAt: -1 });
  res.json(claims);
});

router.patch("/:id", auth, async (req, res) => {
  try {
    const { status } = req.body;
    if (!["approved", "rejected"].includes(status)) return res.status(400).json({ message: "Status must be approved or rejected." });
    const claim = await Claim.findById(req.params.id).populate("item");
    if (!claim) return res.status(404).json({ message: "Claim not found." });
    const ownsItem = claim.item && String(claim.item.postedBy) === String(req.user._id);
    if (!ownsItem && req.user.role !== "admin") return res.status(403).json({ message: "Only the item owner or admin can review claims." });
    claim.status = status;
    await claim.save();
    if (status === "approved") {
      await Item.findByIdAndUpdate(claim.item._id, { status: "claimed" });
      await Claim.updateMany({ item: claim.item._id, _id: { $ne: claim._id }, status: "pending" }, { status: "rejected" });
    }
    res.json({ message: `Claim ${status}.`, claim });
  } catch { res.status(400).json({ message: "Claim update failed." }); }
});
module.exports = router;
