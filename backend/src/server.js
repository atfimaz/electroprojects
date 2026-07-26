import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import mongoose from "mongoose";
import app from "./config/app.js";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import serviceRoutes from "./routes/serviceRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import docsRoutes from "./routes/docsRoutes.js";
import learningRoutes from "./routes/learningRoutes.js";
import blogRoutes from "./routes/blogRoutes.js";
import projectRoutes from "./routes/projectRoutes.js";
import communityRoutes from "./routes/communityRoutes.js";
import contactRoutes from "./routes/contactRoutes.js";
import reviewRoutes from "./routes/reviewRoutes.js";
import { notFoundHandler } from "./middleware/notFound.js";
import { Category } from "./models/Category.js";
import { Product } from "./models/Product.js";
import { handleError } from "./utils/errors.js";

const envPath = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../.env",
);
dotenv.config({ path: envPath });

const PORT = process.env.PORT || 5000;

app.get("/api/health", async (_req, res) => {
  const dbState = mongoose.connection.readyState;
  const dbStatus =
    dbState === 1 ? "connected" : dbState === 2 ? "connecting" : "disconnected";
  const healthy = dbState === 1;

  res.status(healthy ? 200 : 503).json({
    success: healthy,
    message: healthy ? "MakerHub API is running" : "Database unavailable",
    database: dbStatus,
    timestamp: new Date().toISOString(),
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/requests", serviceRoutes);
app.use("/api/cart", cartRoutes);
app.use("/api/learning", learningRoutes);
app.use("/api/blog", blogRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/community", communityRoutes);
app.use("/api/site", contactRoutes);
app.use("/api/reviews", reviewRoutes);
app.use("/api/docs", docsRoutes);

app.get("/", (_req, res) => {
  res.send("MakerHub backend is online");
});

app.use(notFoundHandler);
app.use(handleError);

const seedData = async () => {
  const categoryCount = await Category.countDocuments();
  if (categoryCount === 0) {
    const categories = [
      {
        name: "Development Boards",
        slug: "development-boards",
        description: "Embedded and prototyping boards",
        icon: "cpu",
      },
      {
        name: "Sensors",
        slug: "sensors",
        description: "Smart sensing components",
        icon: "radar",
      },
      {
        name: "DIY Kits",
        slug: "diy-kits",
        description: "Starter kits and builder packs",
        icon: "box",
      },
      {
        name: "3D Printing",
        slug: "3d-printing",
        description: "Printing materials and services",
        icon: "printer",
      },
    ];

    await Category.create(categories);
  }

  const productCount = await Product.countDocuments();
  if (productCount === 0) {
    const categories = await Category.find();
    await Product.create([
      {
        name: "ESP32 Dev Kit Pro",
        slug: "esp32-dev-kit-pro",
        description: "IoT-ready development board for smart connected devices.",
        price: 49,
        compareAtPrice: 69,
        category: categories[0]?.name || "Development Boards",
        brand: "MakerHub",
        stock: 24,
        featured: true,
        type: "component",
        rating: 4.9,
        reviewCount: 128,
        tags: ["iot", "esp32", "embedded"],
        images: [
          "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80",
        ],
      },
      {
        name: "Industrial Sensor Pack",
        slug: "industrial-sensor-pack",
        description: "Multi-sensor bundle for robotics and automation.",
        price: 29,
        compareAtPrice: 39,
        category: categories[1]?.name || "Sensors",
        brand: "Cubix Labs",
        stock: 18,
        featured: true,
        type: "component",
        rating: 4.8,
        reviewCount: 92,
        tags: ["sensors", "automation"],
        images: [
          "https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=900&q=80",
        ],
      },
      {
        name: "3D Printing Starter Bundle",
        slug: "3d-printing-starter-bundle",
        description: "Everything needed to begin your first print job.",
        price: 89,
        compareAtPrice: 119,
        category: categories[3]?.name || "3D Printing",
        brand: "MakerHub",
        stock: 12,
        featured: true,
        type: "kit",
        rating: 4.7,
        reviewCount: 74,
        tags: ["3dprinting", "starter-kit"],
        images: [
          "https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=900&q=80",
        ],
      },
    ]);
  }
};

const startServer = async () => {
  try {
    if (process.env.MONGO_URI) {
      await mongoose.connect(process.env.MONGO_URI);
      console.log("MongoDB connected");
      await seedData();
    } else {
      console.log(
        "MongoDB URI not provided. Running without database connection.",
      );
    }

    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();
