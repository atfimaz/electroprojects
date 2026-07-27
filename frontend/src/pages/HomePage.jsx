import {
  ArrowRight,
  Cpu,
  GraduationCap,
  Package,
  Sparkles,
  Wrench,
  BookOpen,
  Boxes,
  Rocket,
} from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import api from "../services/api";
import SectionTitle from "../components/SectionTitle";
import ProductCard from "../components/ProductCard";
import KitCard from "../components/KitCard";
import CourseCard from "../components/CourseCard";
import ServiceCard from "../components/ServiceCard";
import BlogCard from "../components/BlogCard";
import Newsletter from "../components/Newsletter";
import LoadingSpinner from "../components/LoadingSpinner";
import SEO from "../components/SEO";

const categories = [
  {
    title: "Development Boards",
    icon: Cpu,
    description: "Professional development boards for connected systems.",
  },
  {
    title: "Sensors",
    icon: Sparkles,
    description: "Precision sensing modules and automation kits.",
  },
  {
    title: "DIY Kits",
    icon: Wrench,
    description: "Starter kits for robotics and embedded electronics.",
  },
  {
    title: "Learning",
    icon: GraduationCap,
    description: "Structured learning pathways and certification programs.",
  },
];

const kits = [
  {
    name: "Arduino Starter Kit",
    description: "Ideal for beginners and student projects.",
    price: 49,
  },
  {
    name: "ESP32 IoT Kit",
    description: "Great for connected devices and automation.",
    price: 79,
  },
  {
    name: "Robotics Core Kit",
    description: "For motion, sensing, and rapid prototyping.",
    price: 129,
  },
];

const services = [
  {
    title: "Embedded Development",
    description: "Custom firmware and controller development.",
    price: 199,
  },
  {
    title: "CAD & 3D Design",
    description: "Mechanical concepts and print-ready model preparation.",
    price: 149,
  },
];

export default function HomePage() {
  const { data: featuredProducts = [], isLoading: productsLoading } = useQuery({
    queryKey: ["products", "featured"],
    queryFn: async () => {
      const { data } = await api.get("/products", {
        params: { featured: true },
      });
      return data.products;
    },
  });

  const { data: courses = [], isLoading: coursesLoading } = useQuery({
    queryKey: ["courses", "featured"],
    queryFn: async () => {
      const { data } = await api.get("/learning", {
        params: { featured: true },
      });
      return data.courses;
    },
  });

  const { data: posts = [], isLoading: postsLoading } = useQuery({
    queryKey: ["blog", "featured"],
    queryFn: async () => {
      const { data } = await api.get("/blog", { params: { featured: true } });
      return data.posts;
    },
  });

  return (
    <div className="space-y-16 pb-12">
      <SEO
        title="Home"
        description="Discover electronics, engineering kits, custom services, tutorials, and on-demand 3D printing on ElectroProject."
        path="/"
      />
      <section className="grid gap-6 rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-950 via-violet-950 to-cyan-700 p-6 shadow-[0_25px_80px_-20px_rgba(34,211,238,0.45)] sm:rounded-[2rem] sm:p-8 lg:grid-cols-[1.15fr_0.85fr] lg:p-12 dark:border-slate-800">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <p className="inline-flex rounded-full border border-white/30 bg-white/15 px-3 py-1 text-xs font-medium text-cyan-50 sm:text-sm">
            Engineering platform for builders and innovators
          </p>
          <h1 className="mt-4 text-3xl font-bold tracking-tight text-white sm:mt-6 sm:text-4xl lg:text-5xl xl:text-6xl">
            Build smarter products with ElectroProject.
          </h1>
          <p className="mt-4 text-base text-cyan-50 sm:mt-6 sm:text-lg">
            Discover electronics, engineering kits, custom services, tutorials,
            and on-demand 3D printing in one premium platform crafted for modern
            builders.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 sm:mt-8 sm:gap-4">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-cyan-700 transition hover:bg-slate-100 sm:px-6 sm:py-3"
            >
              Explore Marketplace <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/services"
              className="rounded-full border border-white/30 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10 sm:px-6 sm:py-3"
            >
              Request Services
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="rounded-2xl border border-white/20 bg-white/10 p-4 backdrop-blur sm:rounded-[2rem] sm:p-6"
        >
          <div className="rounded-xl border border-white/20 bg-slate-950/30 p-4 sm:rounded-[1.5rem] sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-cyan-100">Weekly demand</p>
                <p className="mt-1 text-2xl font-semibold text-white sm:mt-2 sm:text-3xl">+24%</p>
              </div>
              <div className="rounded-2xl bg-white/15 p-2.5 text-white sm:p-3">
                <Package className="h-6 w-6 sm:h-8 sm:w-8" />
              </div>
            </div>
            <div className="mt-5 space-y-3 sm:mt-8 sm:space-y-4">
              {[
                "Rapid prototyping",
                "Embedded systems support",
                "Custom CAD and print jobs",
              ].map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 rounded-xl border border-white/10 bg-slate-900/40 px-3 py-2.5 text-sm text-cyan-50 sm:rounded-2xl sm:px-4 sm:py-3"
                >
                  <div className="h-2 w-2 flex-shrink-0 rounded-full bg-cyan-300 sm:h-2.5 sm:w-2.5" />
                  {item}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      <section>
        <SectionTitle
          eyebrow="Categories"
          title="Everything an engineer needs"
          description="Browse curated categories from components to learning resources and custom services."
          centered
        />
        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <div
                key={category.title}
                className="group overflow-hidden rounded-2xl border border-slate-200/60 bg-white/70 backdrop-blur transition hover:border-slate-300 hover:shadow-[0_20px_60px_rgba(37,99,235,0.15)] dark:border-slate-800/60 dark:bg-slate-900/70 dark:hover:border-slate-700 dark:hover:shadow-[0_20px_60px_rgba(6,182,212,0.1)]"
              >
                <div className="aspect-video bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950 p-6 flex items-center justify-center">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-white/20 text-white backdrop-blur-sm">
                    <Icon className="h-7 w-7" />
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                    {category.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section>
        <SectionTitle
          eyebrow="Featured Products"
          title="Popular picks for rapid prototyping"
          description="Build faster with premium components and starter kits trusted by innovators."
        />
        {productsLoading ? (
          <LoadingSpinner />
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {featuredProducts.map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                showBorder={false}
              />
            ))}
          </div>
        )}
      </section>

      <section>
        <SectionTitle
          eyebrow="Project Kits"
          title="DIY and project starter kits"
          description="Choose the right kit for robotics, electronics, and hands-on experimentation."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {kits.map((kit) => (
            <KitCard key={kit.name} kit={kit} />
          ))}
        </div>
      </section>

      <section>
        <SectionTitle
          eyebrow="Learning"
          title="Structured learning for modern engineering teams"
          description="From fundamentals to advanced design, grow your capabilities with guided courses."
        />
        {coursesLoading ? (
          <LoadingSpinner />
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {courses.map((course) => (
              <CourseCard key={course._id} course={course} />
            ))}
          </div>
        )}
      </section>

      <section>
        <SectionTitle
          eyebrow="Services"
          title="Professional engineering support on demand"
          description="From firmware and IoT to CAD and 3D design, ship faster with expert support."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </section>

      <section>
        <SectionTitle
          eyebrow="Latest Blog"
          title="Knowledge from the ElectroProject community"
          description="Read practical write-ups and engineering insights curated for makers and product teams."
        />
        {postsLoading ? (
          <LoadingSpinner />
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {posts.map((post) => (
              <BlogCard key={post._id} post={post} />
            ))}
          </div>
        )}
      </section>

      <section className="overflow-hidden rounded-2xl border border-slate-200/50 bg-white/50 p-8 backdrop-blur dark:border-slate-800/50 dark:bg-slate-900/50">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
              3D Printing
            </p>
            <h3 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">
              Turn Your Design Into Reality
            </h3>
            <p className="mt-3 text-slate-600 dark:text-slate-400">
              Upload STL, OBJ, or 3MF files and receive a quote in minutes with
              our professional 3D printing services.
            </p>
          </div>
          <Link
            to="/3d-printing"
            className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 dark:bg-cyan-600 dark:hover:bg-cyan-700"
          >
            Start a Print Request <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
