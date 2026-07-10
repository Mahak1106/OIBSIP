require("dotenv").config();

const http = require("http");
const checkInventory = require("./jobs/inventoryJob");

const app = require("./app");
const connectDB = require("./config/db");

const PORT = process.env.PORT || 5000;

// Connect Database
connectDB().then(() => {
  console.log("✅ MongoDB Connected");

  // Start Inventory Monitoring
  checkInventory();
});

// Create HTTP Server
const server = http.createServer(app);

// Start Server
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});