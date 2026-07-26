import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowRight,
  BadgeCheck,
  Download,
  ShieldCheck,
  Star,
} from "lucide-react";
import toast from "react-hot-toast";
import api from "../services/api";
import { useCart } from "../hooks/useCart";
import { useAuthContext } from "../contexts/AuthContext";
import LoadingSpinner from "../components/LoadingSpinner";
import SEO from "../components/SEO";
import Rating from "../components/Rating";

export default function ProductPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user } = useAuthContext();
  const { addToCart, adding } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [mainImageIndex, setMainImageIndex] = useState(0);
  const [reviewForm, setReviewForm] = useState({
    rating: 5,
    title: "",
    comment: "",
  });
  const [submittingReview, setSubmittingReview] = useState(false);

  const getImageUrl = (item) => {
    if (!item) return undefined;
    if (typeof item === "string") return item;
    return item.url || item.secure_url || item.path || undefined;
  };

  const {
    data: product,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["product", slug],
    queryFn: async () => {
      const { data } = await api.get(`/products/${slug}`);
      return data.product;
    },
  });

  const { data: reviews = [] } = useQuery({
    queryKey: ["reviews", product?._id],
    queryFn: async () => {
      const { data } = await api.get(`/reviews/product/${product._id}`);
      return data.reviews;
    },
    enabled: Boolean(product?._id),
  });

  const handleAddToCart = async () => {
    const result = await addToCart(product._id, quantity);
    if (result.needsAuth) {
      toast.error("Please sign in to add items to your cart.");
      navigate("/login");
      return;
    }
    if (result.success) {
      toast.success("Added to cart!");
    } else {
      toast.error(result.message);
    }
  };

  const handleReviewSubmit = async (event) => {
    event.preventDefault();
    if (!user) {
      toast.error("Please sign in to leave a review.");
      navigate("/login");
      return;
    }

    setSubmittingReview(true);
    try {
      await api.post("/reviews", {
        productId: product._id,
        rating: reviewForm.rating,
        title: reviewForm.title,
        comment: reviewForm.comment,
      });
      toast.success("Review submitted!");
      setReviewForm({ rating: 5, title: "", comment: "" });
      queryClient.invalidateQueries({ queryKey: ["reviews", product._id] });
      queryClient.invalidateQueries({ queryKey: ["product", slug] });
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to submit review.");
    } finally {
      setSubmittingReview(false);
    }
  };

  if (isLoading) return <LoadingSpinner />;

  if (isError || !product) {
    return (
      <div className="text-center">
        <p className="text-slate-600 dark:text-slate-400">Product not found.</p>
        <Link to="/shop" className="mt-4 inline-flex text-blue-600">
          Back to shop
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <SEO title={product.name} description={product.description} />
        <div className="rounded-[2rem] border border-white/10 bg-white/90 p-6 dark:bg-slate-900/80">
          <div className="aspect-[4/3] rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-brand-500/20 via-cyan-500/10 to-slate-800 overflow-hidden">
            {getImageUrl(product.images?.[mainImageIndex]) ? (
              <img
                src={getImageUrl(product.images?.[mainImageIndex])}
                alt={product.name}
                className="h-full w-full object-contain"
              />
            ) : null}
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {(product.images?.length ? product.images : [1, 2, 3])
              .slice(0, 3)
              .map((item, index) => (
                <button
                  type="button"
                  key={typeof item === "string" ? item : index}
                  onClick={() => setMainImageIndex(index)}
                  className={`h-24 rounded-2xl border border-white/10 bg-slate-100 dark:bg-slate-950/40 overflow-hidden ${index === mainImageIndex ? "ring-2 ring-blue-500" : ""}`}
                >
                  {getImageUrl(item) ? (
                    <img
                      src={getImageUrl(item)}
                      alt={`${product.name} ${index + 1}`}
                      className="h-full w-full object-cover"
                    />
                  ) : null}
                </button>
              ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-[2rem] border border-white/10 bg-white/90 p-6 dark:bg-slate-900/80">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-400">
              {product.category}
            </p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">
              {product.name}
            </h1>
            <p className="mt-4 text-slate-400">{product.description}</p>
            {product.rating > 0 ? (
              <div className="mt-4 flex items-center gap-2 text-amber-400">
                <Star className="h-4 w-4 fill-current" />
                <span>
                  {product.rating} ({product.reviewCount} reviews)
                </span>
              </div>
            ) : null}
            <div className="mt-6 flex items-center gap-2 text-sm text-emerald-400">
              <BadgeCheck className="h-4 w-4" />{" "}
              {product.stock > 0
                ? `In stock (${product.stock})`
                : "Out of stock"}{" "}
              • Ships within 24 hours
            </div>
            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-6">
              <div>
                <p className="text-sm text-slate-400">Starting at</p>
                <p className="text-3xl font-semibold text-slate-900 dark:text-white">
                  ₹{product.price}
                </p>
              </div>
              <div className="flex items-center gap-3">
                <input
                  type="number"
                  min="1"
                  max={product.stock}
                  value={quantity}
                  onChange={(event) => setQuantity(Number(event.target.value))}
                  className="w-16 rounded-xl border border-white/10 bg-slate-100 dark:bg-slate-950/40 px-3 py-2 text-center text-slate-900 dark:text-white"
                />
                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={adding || product.stock < 1}
                  className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-5 py-3 font-semibold text-white disabled:opacity-60"
                >
                  {adding ? "Adding..." : "Add to Cart"}{" "}
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>

          {product.downloads?.length > 0 ? (
            <div className="rounded-[2rem] border border-white/10 bg-white/90 p-6 dark:bg-slate-900/80">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
                Included resources
              </h2>
              <div className="mt-4 space-y-3">
                {product.downloads.map((item) => (
                  <div
                    key={item}
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-slate-50 dark:bg-slate-950/40 px-4 py-3 text-sm text-slate-600 dark:text-slate-300"
                  >
                    <span>{item}</span>
                    <button
                      type="button"
                      className="inline-flex items-center gap-2 text-brand-400"
                    >
                      <Download className="h-4 w-4" /> Download
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          <div className="rounded-[2rem] border border-white/10 bg-white/90 p-6 dark:bg-slate-900/80">
            <div className="flex items-center gap-3 text-slate-300">
              <ShieldCheck className="h-5 w-5 text-emerald-400" />
              Secure checkout, verified vendors, and fast delivery across the
              globe.
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-[2rem] border border-white/10 bg-white/90 p-6 dark:bg-slate-900/80">
        <h2 className="text-xl font-semibold text-slate-900 dark:text-white">
          Customer reviews
        </h2>
        {reviews.length === 0 ? (
          <p className="mt-4 text-sm text-slate-400">
            No reviews yet. Be the first to review this product.
          </p>
        ) : (
          <div className="mt-6 space-y-4">
            {reviews.map((review) => (
              <div
                key={review._id}
                className="rounded-2xl border border-white/10 bg-slate-50 dark:bg-slate-950/40 p-4"
              >
                <div className="flex items-center justify-between">
                  <p className="font-medium text-slate-900 dark:text-white">
                    {review.user?.name || "Customer"}
                  </p>
                  <Rating value={review.rating} />
                </div>
                {review.title ? (
                  <p className="mt-2 text-sm font-medium text-slate-300">
                    {review.title}
                  </p>
                ) : null}
                <p className="mt-2 text-sm text-slate-400">{review.comment}</p>
              </div>
            ))}
          </div>
        )}

        <form
          onSubmit={handleReviewSubmit}
          className="mt-8 space-y-4 border-t border-white/10 pt-6"
        >
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
            Write a review
          </h3>
          <div className="flex items-center gap-3">
            <label className="text-sm text-slate-400">Rating</label>
            <select
              className="rounded-xl border border-white/10 bg-slate-100 dark:bg-slate-950/40 px-3 py-2 text-slate-900 dark:text-white"
              value={reviewForm.rating}
              onChange={(e) =>
                setReviewForm({ ...reviewForm, rating: Number(e.target.value) })
              }
            >
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>
                  {n} stars
                </option>
              ))}
            </select>
          </div>
          <input
            className="w-full rounded-2xl border border-white/10 bg-slate-100 dark:bg-slate-950/40 px-4 py-3 text-slate-900 dark:text-white outline-none"
            placeholder="Review title (optional)"
            value={reviewForm.title}
            onChange={(e) =>
              setReviewForm({ ...reviewForm, title: e.target.value })
            }
          />
          <textarea
            className="min-h-24 w-full rounded-2xl border border-white/10 bg-slate-100 dark:bg-slate-950/40 px-4 py-3 text-slate-900 dark:text-white outline-none"
            placeholder="Share your experience"
            value={reviewForm.comment}
            onChange={(e) =>
              setReviewForm({ ...reviewForm, comment: e.target.value })
            }
            required
          />
          <button
            type="submit"
            disabled={submittingReview}
            className="rounded-full bg-brand-500 px-5 py-3 font-semibold text-white disabled:opacity-60"
          >
            {submittingReview ? "Submitting..." : "Submit review"}
          </button>
        </form>
      </div>
    </div>
  );
}
