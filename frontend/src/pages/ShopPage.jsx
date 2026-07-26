import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Search, X, Sliders } from "lucide-react";
import api from "../services/api";
import ProductCard from "../components/ProductCard";
import LoadingSpinner from "../components/LoadingSpinner";
import EmptyState from "../components/EmptyState";
import SEO from "../components/SEO";

const techStack = [
  "ESP32",
  "Arduino",
  "#IoT",
  "MIPS",
  "#Arduino",
  "#IoT",
  "RISC-V",
  "FPGA",
];

export default function ShopPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [selectedTechs, setSelectedTechs] = useState([]);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const { data: products = [], isLoading } = useQuery({
    queryKey: ["products", search, category, priceRange, selectedTechs],
    queryFn: async () => {
      const params = {};
      if (search) params.search = search;
      if (category) params.category = category;
      const { data } = await api.get("/products", { params });
      return data.products || [];
    },
  });

  const { data: categories = [] } = useQuery({
    queryKey: ["categories"],
    queryFn: async () => {
      const { data } = await api.get("/products/categories");
      return data.categories || [];
    },
  });

  const toggleTech = (tech) => {
    setSelectedTechs((prev) =>
      prev.includes(tech) ? prev.filter((t) => t !== tech) : [...prev, tech],
    );
  };

  const filteredProducts = products.filter(
    (p) => p.price >= priceRange[0] && p.price <= priceRange[1],
  );

  const Sidebar = () => (
    <aside className="space-y-6 rounded-2xl border border-slate-200/50 bg-white/50 p-6 backdrop-blur dark:border-slate-800/50 dark:bg-slate-900/50">
      <div>
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
          Category
        </h3>
        <ul className="mt-4 space-y-2">
          {["All", ...categories.map((c) => c.name)].map((cat) => (
            <li key={cat}>
              <button
                onClick={() => setCategory(cat === "All" ? "" : cat)}
                className={`text-sm transition ${
                  (cat === "All" && !category) || category === cat
                    ? "font-semibold text-blue-600 dark:text-cyan-400"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                {cat}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="border-t border-slate-200/50 pt-4 dark:border-slate-800/50">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
          Technology Stack
        </h3>
        <div className="mt-4 flex flex-wrap gap-2">
          {techStack.map((tech) => (
            <button
              key={tech}
              onClick={() => toggleTech(tech)}
              className={`rounded-full px-3 py-1.5 text-xs font-medium transition ${
                selectedTechs.includes(tech)
                  ? "bg-blue-600 text-white dark:bg-cyan-600"
                  : "border border-slate-300 bg-slate-50 text-slate-700 hover:border-blue-300 hover:bg-blue-50/50 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-300 dark:hover:border-cyan-500 dark:hover:bg-slate-700/50"
              }`}
            >
              {tech}
            </button>
          ))}
        </div>
      </div>

      <div className="border-t border-slate-200/50 pt-4 dark:border-slate-800/50">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
          Price Range
        </h3>
        <div className="mt-4 space-y-3">
          <input
            type="range"
            min="0"
            max="500"
            value={priceRange[1]}
            onChange={(e) =>
              setPriceRange([priceRange[0], parseInt(e.target.value)])
            }
            className="w-full"
          />
          <div className="flex items-center justify-between text-sm text-slate-600 dark:text-slate-400">
            <span>₹{priceRange[0]}</span>
            <span>₹{priceRange[1]}</span>
          </div>
        </div>
      </div>
    </aside>
  );

  return (
    <div className="space-y-6">
      <SEO
        title="Shop"
        description="Browse engineering components, development boards, sensors, and DIY kits."
        path="/shop"
      />

      <div className="rounded-2xl border border-slate-200/50 bg-white/50 p-6 backdrop-blur dark:border-slate-800/50 dark:bg-slate-900/50">
        <div className="flex flex-col gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
              CATEGORY
            </p>
            <h1 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
              Browse Components
            </h1>
          </div>
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                className="w-full rounded-full border border-slate-300 bg-white py-3 pl-12 pr-4 text-sm placeholder-slate-500 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:placeholder-slate-400 dark:focus:border-cyan-500 dark:focus:ring-cyan-500/20"
                placeholder="Search components..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <button
              onClick={() => setMobileFiltersOpen(true)}
              className="flex items-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 lg:hidden"
            >
              <Sliders className="h-4 w-4" /> Filters
            </button>
          </div>
        </div>
      </div>

      <div className="flex gap-6">
        <div className="hidden w-64 shrink-0 lg:block">
          <Sidebar />
        </div>

        {mobileFiltersOpen && (
          <div className="fixed inset-0 z-40 bg-black/50 lg:hidden">
            <div className="absolute left-0 top-0 h-full w-72 overflow-y-auto bg-white p-6 dark:bg-slate-900">
              <button
                onClick={() => setMobileFiltersOpen(false)}
                className="mb-4 text-slate-500"
              >
                <X className="h-5 w-5" />
              </button>
              <Sidebar />
            </div>
          </div>
        )}

        <div className="min-w-0 flex-1">
          <div className="mb-6 flex items-center justify-between">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Showing {filteredProducts.length} of {products.length} results
            </p>
            <select className="rounded-full border border-slate-300 bg-white px-4 py-2 text-sm dark:border-slate-700 dark:bg-slate-800 dark:text-white">
              <option>Latest Arrivals</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Highest Rated</option>
            </select>
          </div>

          {isLoading ? (
            <LoadingSpinner />
          ) : filteredProducts.length === 0 ? (
            <EmptyState
              title="No products found"
              description="Try adjusting your filters."
            />
          ) : (
            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product._id}
                  product={product}
                  showBorder={true}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
