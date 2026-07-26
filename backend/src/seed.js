import path from "path";
import { fileURLToPath } from "url";
import dotenv from "dotenv";
import mongoose from "mongoose";
import { Category } from "./models/Category.js";
import { Product } from "./models/Product.js";
import { LearningCourse } from "./models/LearningCourse.js";
import { BlogPost } from "./models/BlogPost.js";
import { Project } from "./models/Project.js";
import { User } from "./models/User.js";

const envPath = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../.env",
);
dotenv.config({ path: envPath });

const seed = async () => {
  if (!process.env.MONGO_URI) {
    console.log("No MONGO_URI configured. Seed skipped.");
    return;
  }

  await mongoose.connect(process.env.MONGO_URI);

  const admin = await User.findOne({ role: "admin" });
  if (!admin) {
    const hashed = await import("./utils/auth.js").then(({ hashPassword }) =>
      hashPassword("Admin@123"),
    );
    await User.create({
      name: "Administrator",
      email: "admin@makerhub.dev",
      password: hashed,
      role: "admin",
    });
  }

  const categoryCount = await Category.countDocuments();
  if (categoryCount === 0) {
    await Category.create([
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
    ]);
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
    ]);
  }

  const courseCount = await LearningCourse.countDocuments();
  if (courseCount === 0) {
    await LearningCourse.create({
      title: "Embedded Systems Fundamentals",
      slug: "embedded-systems-fundamentals",
      description:
        "A practical course for building reliable embedded solutions.",
      category: "Embedded",
      difficulty: "Beginner",
      price: 49,
      isPremium: true,
      featured: true,
      sections: [
        {
          title: "Getting Started",
          lessons: [
            {
              title: "Hardware overview",
              durationMinutes: 20,
              isFree: true,
              order: 1,
            },
          ],
          order: 1,
        },
      ],
      status: "published",
    });
  }

  const postCount = await BlogPost.countDocuments();
  if (postCount === 0) {
    const user = await User.findOne({ role: "admin" });
    await BlogPost.create({
      title: "How to design reliable prototypes",
      slug: "how-to-design-reliable-prototypes",
      excerpt: "A guide to faster validation for engineering builds.",
      content: "Use rapid prototyping and test loops early.",
      category: "Engineering",
      tags: ["prototype", "manufacturing"],
      author: user._id,
      status: "published",
      featured: true,
      readingTime: 4,
    });
  }

  const projectCount = await Project.countDocuments();
  if (projectCount === 0) {
    const user = await User.findOne({ role: "admin" });
    await Project.create({
      title: "Home Automation Controller",
      slug: "home-automation-controller",
      description:
        "A small controller for smart devices built with Arduino and sensors.",
      shortDescription: "Smart home prototype",
      category: "Prototype",
      difficulty: "Intermediate",
      estimatedCost: 120,
      componentsUsed: ["ESP32", "Relay Module", "Sensors"],
      featured: true,
      status: "published",
      author: user._id,
    });
  }

  console.log("Seed completed");
  await mongoose.disconnect();
};

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
