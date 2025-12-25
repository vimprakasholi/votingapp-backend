import express from "express";
import bodyParser from "body-parser";
import multer from "multer";
import config from "./config/config.js";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoute.js";
import userRoutes from "./routes/userRoute.js";
import candidateRoutes from "./routes/candidateRoute.js";
import auth from "./middlewares/auth.js";
import connectCloudinary from "./config/cloudinary.js";

const app = express();

const upload = multer({ storage: multer.memoryStorage() });

connectDB();
connectCloudinary();

app.use(bodyParser.json());

app.get("/", (req, res) => {
  res.status(201).json({
    name: config.name,
    port: config.port,
    version: config.version,
  });
});

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/users", auth, upload.single("image"), userRoutes);
app.use("/api/v1/candidates", auth, upload.single("image"), candidateRoutes);

app.listen(config.port, () => {
  console.log(`Server is running on port: ${config.port}`);
});
