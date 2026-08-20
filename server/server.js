import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import dns from "node:dns";
import path from "path";
import cookieParser from "cookie-parser";

import { connectDB } from "./config/db.js";

import userRoute from "./routes/userRoute.js";
import productRoute from "./routes/productRoute.js";
import cartRoute from "./routes/cartRoute.js";
import orderRoute from "./routes/orderRoute.js";
import paymentRoutes from "./routes/paymentRoute.js";

import adminRoute from "./routes/admin/adminRoutes.js";
import adminOrderRoute from "./routes/admin/adminOrderRoute.js";

dotenv.config();

dns.setServers([
  "8.8.8.8",
  "8.8.4.4",
]);

await connectDB();

const app = express();

// =====================================================
// CORS
// =====================================================

app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
    ],
    credentials: true,
  })
);

// =====================================================
// MIDDLEWARE
// =====================================================

app.use(
  express.json({
    limit: "10mb",
  })
);

app.use(
  express.urlencoded({
    extended: true,
    limit: "10mb",
  })
);

app.use(cookieParser());

// =====================================================
// STATIC
// =====================================================

app.use(
  "/uploads",
  express.static(
    path.join(
      process.cwd(),
      "uploads"
    )
  )
);

// =====================================================
// ADMIN
// =====================================================

app.use(
  "/api/admin",
  adminRoute
);

app.use(
  "/api/admin/users",
  userRoute
);

app.use(
  "/api/admin/order",
  adminOrderRoute
);

// =====================================================
// USER
// =====================================================

app.use(
  "/api/user",
  userRoute
);

// =====================================================
// PRODUCT
// =====================================================

app.use(
  "/api/product",
  productRoute
);

// Optional same product API
app.use(
  "/api/products",
  productRoute
);

// =====================================================
// CART
// =====================================================

app.use(
  "/api/cart",
  cartRoute
);

// =====================================================
// ORDER
// =====================================================

app.use(
  "/api/order",
  orderRoute
);

// =====================================================
// PAYMENT
// =====================================================

app.use(
  "/api/payment",
  paymentRoutes
);

// =====================================================
// TEST
// =====================================================

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "E-commerce API is running",
  });
});

// =====================================================
// SERVER
// =====================================================

const SERVER =
  process.env.PORT || 5000;

app.listen(SERVER, () => {
  console.log(
    `🚀 Server running at http://localhost:${SERVER}`
  );
});