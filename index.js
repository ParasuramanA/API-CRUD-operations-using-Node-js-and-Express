const express = require("express");
require("./db/db"); // connect DB

const app = express();
app.use(express.json());

// ✅ FIXED: added leading slash
app.use("/api/users", require("./routes/routes"));

app.listen(3000, () => console.log("🚀 Server running on http://localhost:3000"));
