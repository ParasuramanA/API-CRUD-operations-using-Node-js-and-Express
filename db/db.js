const mongoose = require("mongoose");

mongoose.connect("mongodb://localhost:27017/userdb")
  .then(() => console.log("✅ Database connected"))
  .catch((err) => console.error("❌ DB Connection Error:", err));

module.exports = mongoose;
