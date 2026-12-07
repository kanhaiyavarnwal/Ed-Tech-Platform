import dotenv from "dotenv";

import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import fileUpload from "express-fileupload";
import userRoutes from "./routes/userRoutes.js";
import courseRoutes from "./routes/courseRoute.js";
import profileRoutes from "../src/routes/profileRoutes.js";
import paymentRoutes from "../src/routes/paymentRoutes.js";
import contactRoutes from "../src/routes/contactRoutes.js";
import { cloudinaryConnect } from "./utils/cloudinary.js";
import { connectDb } from "./database/index.js";
import { ApiResponse } from "./utils/ApiResponse.js";
import { User } from "./models/User.js";
dotenv.config({
  path: "./.env",
});
const app = express();
const port = process.env.PORT || 4000;
app.use(express.json());
app.use(express.urlencoded({ extended: true, limit: "16KB" }));

app.use(
  cors({
    origin:  ["http://localhost:3000",  "https://ed-tech-platform-mu-mocha.vercel.app"],
    credentials: true,
  }),
);

app.use(cookieParser({}));

app.use(
  fileUpload({
    useTempFiles: true,
    tempFileDir: "/tmp",
  }),
);

app.use("/user", userRoutes);
app.use("/profile", profileRoutes);
app.use("/course", courseRoutes);

app.use("/payment", paymentRoutes);
app.use("/contact", contactRoutes);

app.get("/", (req, res) => {
  return res.json(new ApiResponse(202, User, "your server is up running"));
});

 app.use((err, req, res, next) => {
  // console.log("ERROR:", err);

  res.status(err.statusCode).json({
    success: false,
    message: err.message || "Something went wrong",
    error: err.error || [],
  });
});

cloudinaryConnect();
connectDb()
  .then(() => {
    app.listen(port, () => {
      console.log(`your port no is -> !! ${port}`);
    });
  })
  .catch((err) => {
    console.log("facing technical issue in index.js  during runn the port");
  });



export default app;
