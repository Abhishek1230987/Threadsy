
import "dotenv/config";

import connectDB from "./config/mongodb.js";
import connectCloudinary from "./config/cloudinary.js";
import app from "./app.js";

// App configuration
const PORT = process.env.PORT || 5000;

// Database and Cloudinary configuration
const startServer = async () => {
  try {
    await connectDB();

    connectCloudinary();

    app.listen(PORT, () => {
      console.log(`Server Started on port ${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error);
    process.exit(1);
  }
};

startServer();
