import { ArrowRight, ShoppingCart, Star } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";
import toast from "react-hot-toast";
import BorderBeam from "../components/BorderBeam";

export default function ProductCard({ product, showBorder = false }) {
  const slug = product.slug || product.id;
  const category = product.category?.name || product.category;
  const rating = product.rating || 0;
  const stock = product.stock || 0;

  const { addToCart } = useCart();

  const cover = (() => {
    if (!product) return undefined;
    const first = product.images && product.images[0];
    if (!first) return undefined;
    return typeof first === "string" ? first : first?.url || undefined;
  })();

  const getStockBadge = () => {
    if (stock === 0) {
      return {
        text: "OUT OF STOCK",
        color: "bg-red-500/20 text-red-500",
      };
    }

    if (stock < 5) {
      return {
        text: "BACKORDER",
        color: "bg-orange-500/20 text-orange-500",
      };
    }

    return {
      text: "IN STOCK",
      color: "bg-emerald-500/20 text-emerald-500",
    };
  };

  const handleAddCart = async () => {
    const result = await addToCart(product._id, 1);

    if (result.success) {
      toast.success("Added to cart!");
    } else if (result.needsAuth) {
      toast.error("Please log in to add items");
    } else {
      toast.error(result.message);
    }
  };

  const badge = getStockBadge();

  return (
    <div className="group relative overflow-hidden rounded-2xl p-[1px]">
      {/* Running single beam border */}
      {/* Running border only on Shop page */}
      {showBorder && (
        <BorderBeam duration={5} colorFrom="#06b6d4" colorTo="#2563eb" />
      )}

      {/* Product Card */}
      <article
        className="
        relative m-[2px]
        overflow-hidden
        rounded-2xl
        border border-slate-200/60
        bg-white/90
        backdrop-blur
        transition-all duration-300
        hover:-translate-y-1
        hover:shadow-[0_20px_60px_rgba(37,99,235,0.15)]
        dark:border-slate-800/60
        dark:bg-slate-900/90
        "
      >
        {/* Product Preview */}
        <div className="relative overflow-hidden  aspect-video rounded-t-2xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-950">
          {cover ? (
            <img
              src={cover}
              alt={product.name || product.title}
              loading="lazy"
              className="absolute inset-0 object-cover w-full h-full"
            />
          ) : null}
          <div className="absolute inset-0 transition duration-300 opacity-0  bg-gradient-to-t from-black/60 via-transparent group-hover:opacity-100" />

          <div className="flex flex-col justify-between h-full p-4">
            <div className="flex gap-2">
              <span
                className={`
                rounded-lg
                px-3
                py-1
                text-xs
                font-bold
                uppercase
                tracking-wider
                ${badge.color}
                `}
              >
                {badge.text}
              </span>

              {rating > 0 && (
                <span className="flex items-center gap-1 px-2 py-1 text-xs font-semibold text-yellow-400 rounded-lg  bg-yellow-500/20">
                  <Star className="w-3 h-3 fill-yellow-400" />
                  {rating.toFixed(1)}
                </span>
              )}
            </div>

            <p
              className="
              text-xs
              uppercase
              tracking-[0.25em]
              text-cyan-400
              "
            >
              {category}
            </p>
          </div>
        </div>

        {/* Product Details */}
        <div className="p-5 space-y-4">
          <div>
            <p className="text-xs font-semibold tracking-wider uppercase  text-slate-500 dark:text-slate-400">
              {category}
            </p>

            <h3 className="mt-2 text-lg font-bold  line-clamp-2 text-slate-900 dark:text-white">
              {product.name || product.title}
            </h3>
          </div>

          <p className="text-sm  line-clamp-2 text-slate-600 dark:text-slate-400">
            {product.description || product.shortDescription}
          </p>

          <div className="flex items-end justify-between pt-4 border-t  border-slate-200 dark:border-slate-800">
            <div>
              <p className="text-xs text-slate-500">Price</p>

              <p className="text-2xl font-extrabold  text-slate-900 dark:text-white">
                ₹{product.price}
              </p>
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleAddCart}
                disabled={stock === 0}
                aria-label="Add to cart"
                className="
                rounded-xl
                bg-blue-600
                p-2.5
                text-white
                transition-all
                hover:scale-105
                hover:bg-blue-700
                disabled:cursor-not-allowed
                disabled:opacity-50
                dark:bg-cyan-600
                dark:hover:bg-cyan-700
                "
              >
                <ShoppingCart className="w-5 h-5" />
              </button>

              <Link
                to={`/product/${slug}`}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold transition-all  rounded-xl bg-slate-100 text-slate-900 hover:scale-105 hover:bg-slate-200 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
              >
                View
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </article>
    </div>
  );
}
