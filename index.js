const express = require("express");
const cors = require('cors')
const app = express();
require("dotenv").config();
const sequelize = require("./db/db_connection");
const userRoutes = require("./Routes/UserRoutes");
const user = require("./models/create_student");
app.use(cors())
app.use(express.json());
app.use("/users", userRoutes);

// Sync models and start server
sequelize.sync().then(() => {
  console.log("🛠️ Models synced with DB");
  const PORT =  5000;
  app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
  });
});
