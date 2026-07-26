import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function RecentlyViewed({ max = 4 }) {
  const [items, setItems] = useState([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("recentlyViewed") || "[]";
      const parsed = JSON.parse(raw);
      setItems(Array.isArray(parsed) ? parsed.slice(0, max) : []);
    } catch (e) {
      setItems([]);
    }
  }, [max]);

  if (!items || items.length === 0) return null;

  return (
    <section className="mt-8">
      <h3 className="text-lg font-semibold text-white mb-4">Recently viewed</h3>
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {items.map((p) => (
          <Link
            key={p._id}
            to={`/product/${p.slug}`}
            className="group block overflow-hidden rounded-2xl border border-white/10 bg-white/90 p-3 hover:shadow-lg dark:bg-slate-900/80"
          >
            <div className="aspect-square overflow-hidden rounded-lg bg-slate-800">
              {p.images ? (
                <img
                  src={p.images}
                  alt={p.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="h-full w-full" />
              )}
            </div>
            <p className="mt-2 text-sm font-medium text-white line-clamp-2">
              {p.name}
            </p>
            <p className="text-sm text-slate-400">₹{p.price}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}
