const router = require("express").Router();
const Item = require("../models/Item");
const { auth } = require("../middleware/auth");

router.get("/", async (req, res) => {
  try {
    const { search, type, category, location, status } = req.query;
    const query = {};
    if (type && ["lost", "found"].includes(type)) query.type = type;
    if (category) query.category = category;
    if (location) query.location = new RegExp(location, "i");
    if (status) query.status = status;
    if (search) query.$or = [
      { title: new RegExp(search, "i") }, { description: new RegExp(search, "i") },
      { category: new RegExp(search, "i") }, { location: new RegExp(search, "i") }
    ];
    const items = await Item.find(query).populate("postedBy", "name").sort({ createdAt: -1 });
    res.json(items);
  } catch (err) { res.status(500).json({ message: "Could not fetch items.", error: err.message }); }
});

router.get("/user/mine", auth, async (req, res) => {
  const items = await Item.find({ postedBy: req.user._id }).sort({ createdAt: -1 });
  res.json(items);
});

router.get("/:id", async (req, res) => {
  try {
    const item = await Item.findById(req.params.id).populate("postedBy", "name");
    if (!item) return res.status(404).json({ message: "Item not found." });
    res.json(item);
  } catch { res.status(400).json({ message: "Invalid item ID." }); }
});

router.post("/", auth, async (req, res) => {
  try {
    const { title, type, category, description, location, date, imageUrl } = req.body;
    if (!title || !type || !category || !description || !location || !date)
      return res.status(400).json({ message: "Please fill all required fields." });
    if (!["lost", "found"].includes(type)) return res.status(400).json({ message: "Type must be lost or found." });
    const item = await Item.create({ title, type, category, description, location, date, imageUrl: imageUrl || "", postedBy: req.user._id });
    res.status(201).json(item);
  } catch (err) { res.status(400).json({ message: "Could not create item.", error: err.message }); }
});

router.put("/:id", auth, async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found." });
    if (String(item.postedBy) !== String(req.user._id) && req.user.role !== "admin")
      return res.status(403).json({ message: "You can only edit your own listing." });
    const allowed = ["title", "category", "description", "location", "date", "imageUrl", "status"];
    allowed.forEach(k => { if (req.body[k] !== undefined) item[k] = req.body[k]; });
    await item.save();
    res.json(item);
  } catch (err) { res.status(400).json({ message: "Update failed.", error: err.message }); }
});

router.delete("/:id", auth, async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: "Item not found." });
    if (String(item.postedBy) !== String(req.user._id) && req.user.role !== "admin")
      return res.status(403).json({ message: "You can only delete your own listing." });
    await item.deleteOne();
    res.json({ message: "Item deleted." });
  } catch { res.status(400).json({ message: "Invalid item ID." }); }
});

module.exports = router;
