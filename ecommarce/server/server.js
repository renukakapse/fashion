import express from "express";
import dotenv from "dotenv";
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

// =====================================================
// DNS
// =====================================================

dns.setServers([
  "8.8.8.8",
  "8.8.4.4",
]);

// =====================================================
// DATABASE
// =====================================================

await connectDB();

const app = express();

// =====================================================
// CORS
// =====================================================

const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",
  "https://fashion-6.onrender.com",
];

app.use((req, res, next) => {
  const origin = req.headers.origin;

  if (allowedOrigins.includes(origin)) {
    res.header(
      "Access-Control-Allow-Origin",
      origin
    );
  }

  res.header(
    "Access-Control-Allow-Credentials",
    "true"
  );

  res.header(
    "Access-Control-Allow-Methods",
    "GET,POST,PUT,PATCH,DELETE,OPTIONS"
  );

  res.header(
    "Access-Control-Allow-Headers",
    "Content-Type, Authorization, X-Requested-With"
  );

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
});

// =====================================================
// BODY PARSER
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

// =====================================================
// COOKIE
// =====================================================

app.use(cookieParser());

// =====================================================
// STATIC
// =====================================================

app.use(
  "/uploads",
  express.static(
    path.join(process.cwd(), "uploads")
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
// ROOT TEST
// =====================================================

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "E-commerce API is running",
  });
});

// =====================================================
// 404
// =====================================================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// =====================================================
// ERROR HANDLER
// =====================================================

app.use((err, req, res, next) => {
  console.error("❌ SERVER ERROR:", err);

  res.status(500).json({
    success: false,
    message:
      err.message || "Internal Server Error",
  });
});

// =====================================================
// SERVER
// =====================================================

const SERVER =
  process.env.PORT || 5000;

app.listen(SERVER, () => {
  console.log(
    `🚀 Server running on port ${SERVER}`
  );
});