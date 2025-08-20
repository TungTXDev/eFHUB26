const dotenv = require("dotenv");
const app = require("./app");
const connectDB = require("./api/database/connect.mongodb");

dotenv.config({ quiet: true });

const PORT = process.env.PORT || 3000;
const HOSTNAME = "localhost";

const startServer = async () => {
  try {
    await connectDB();

    app.listen(PORT, HOSTNAME, () => {
      console.log(`🚀 Server running at: http://${HOSTNAME}:${PORT}`);
    });
  } catch (err) {
    console.error("Server startup failed:", err.message);
    process.exit(1);
  }
};

startServer();
