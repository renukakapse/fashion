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

app.use(
  cors({
    origin: function (origin, callback) {
      // Allow requests without origin
      // Example: Postman / server-to-server
      if (!origin) {
        return callback(null, true);
      }

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      console.log("❌ CORS BLOCKED:", origin);

      return callback(
        new Error("Not allowed by CORS")
      );
    },

    credentials: true,

    methods: [
      "GET",
      "POST",
      "PUT",
      "PATCH",
      "DELETE",
      "OPTIONS",
    ],

    allowedHeaders: [
      "Content-Type",
      "Authorization",
      "X-Requested-With",
    ],
  })
);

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
// STATIC FILES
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
// TEST API
// =====================================================

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "E-commerce API is running",
  });
});

// =====================================================
// 404 API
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
  console.error("SERVER ERROR:", err);

  if (err.message === "Not allowed by CORS") {
    return res.status(403).json({
      success: false,
      message: "CORS error: Origin not allowed",
    });
  }

  res.status(500).json({
    success: false,
    message: err.message || "Internal Server Error",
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