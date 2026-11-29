require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
const Item = require("./models/Item");

const samples = [
  ["Blue water bottle","lost","Bottle","Blue bottle with stickers","Library","2026-11-20"],
  ["Black wallet","found","Wallet","Black wallet found near cafeteria","Cafeteria","2026-11-21"],
  ["Student ID card","lost","ID Card","University ID card in a transparent holder","Main Block","2026-11-22"],
  ["Wireless earphones","found","Electronics","White wireless earphones in a case","Auditorium","2026-11-22"],
  ["Notebook","lost","Books","Green notebook with class notes","Lecture Hall 2","2026-11-23"],
  ["Umbrella","found","Other","Black folding umbrella","Sports Complex","2026-11-24"],
  ["Calculator","lost","Electronics","Scientific calculator","Lab Block","2026-11-24"],
  ["Keys","found","Keys","Key ring with three keys","Parking Area","2026-11-25"],
  ["Grey hoodie","lost","Clothing","Grey hoodie, medium size","Canteen","2026-11-26"],
  ["USB drive","found","Electronics","Silver USB drive","Computer Lab","2026-11-27"]
];

(async () => {
  await mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/campus_lost_found");
  let admin = await User.findOne({ email: (process.env.ADMIN_EMAIL || "admin@campus.edu").toLowerCase() });
  if (!admin) {
    admin = await User.create({
      name: "Portal Admin", email: process.env.ADMIN_EMAIL || "admin@campus.edu",
      password: await bcrypt.hash(process.env.ADMIN_PASSWORD || "Admin123!", 10), role: "admin"
    });
  }
  const existing = await Item.countDocuments();
  if (existing === 0) {
    const demo = await User.findOne({ email: "demo.student@campus.edu" });
    let student = demo;
    if (!student) student = await User.create({ name: "Demo Student", email: "demo.student@campus.edu", password: await bcrypt.hash("Student123!", 10) });
    await Item.insertMany(samples.map(s => ({ title:s[0], type:s[1], category:s[2], description:s[3], location:s[4], date:new Date(s[5]), postedBy:student._id })));
    console.log("Added 10 demo items.");
  } else console.log("Items already exist; sample data skipped.");
  console.log("Admin login:", process.env.ADMIN_EMAIL || "admin@campus.edu");
  console.log("Admin password:", process.env.ADMIN_PASSWORD || "Admin123!");
  console.log("Demo student: demo.student@campus.edu / Student123!");
  await mongoose.disconnect();
})().catch(e => { console.error(e); process.exit(1); });
