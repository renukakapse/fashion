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
// APP
// =====================================================

const app = express();

// =====================================================
// CORS - FIXED
// =====================================================

const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:5174",

  // FRONTEND RENDER
  "https://fashion-6.onrender.com",
];

app.use(
  cors({
    origin: function (origin, callback) {
      // Postman / server-to-server requests
      if (!origin) {
        return callback(null, true);
      }

      if (allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      console.log("CORS BLOCKED ORIGIN:", origin);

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
    ],
  })
);

// =====================================================
// OPTIONS / PREFLIGHT
// =====================================================

app.options("*", cors());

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
// ADMIN ROUTES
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
// USER ROUTES
// =====================================================

app.use(
  "/api/user",
  userRoute
);

// =====================================================
// PRODUCT ROUTES
// =====================================================

app.use(
  "/api/product",
  productRoute
);

// Optional
app.use(
  "/api/products",
  productRoute
);

// =====================================================
// CART ROUTES
// =====================================================

app.use(
  "/api/cart",
  cartRoute
);

// =====================================================
// ORDER ROUTES
// =====================================================

app.use(
  "/api/order",
  orderRoute
);

// =====================================================
// PAYMENT ROUTES
// =====================================================

app.use(
  "/api/payment",
  paymentRoutes
);

// =====================================================
// HEALTH CHECK
// =====================================================

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "E-commerce API is running",
  });
});

// =====================================================
// PRODUCT TEST ROUTE
// =====================================================

app.get("/test-products", async (req, res) => {
  try {
    res.status(200).json({
      success: true,
      message: "Product API server is working",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});

// =====================================================
// GLOBAL ERROR HANDLER
// =====================================================

app.use((err, req, res, next) => {
  console.error(
    "GLOBAL ERROR:",
    err
  );

  if (err.message === "Not allowed by CORS") {
    return res.status(403).json({
      success: false,
      message: "CORS blocked this origin",
    });
  }

  return res.status(500).json({
    success: false,
    message: "Internal Server Error",
    error: err.message,
  });
});

// =====================================================
// START SERVER
// =====================================================

const SERVER =
  process.env.PORT || 5000;

const startServer = async () => {
  try {
    // Connect MongoDB
    await connectDB();

    app.listen(
      SERVER,
      "0.0.0.0",
      () => {
        console.log(
          `🚀 Server running on port ${SERVER}`
        );

        console.log(
          "✅ Frontend allowed:",
          allowedOrigins
        );
      }
    );
  } catch (error) {
    console.error(
      "❌ SERVER START ERROR:",
      error
    );

    process.exit(1);
  }
};

startServer();