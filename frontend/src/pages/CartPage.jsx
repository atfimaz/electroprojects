import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { Trash2 } from "lucide-react";
import { useAuthContext } from "../contexts/AuthContext";
import { useCart } from "../hooks/useCart";
import SectionTitle from "../components/SectionTitle";
import SEO from "../components/SEO";
import LoadingSpinner from "../components/LoadingSpinner";
import EmptyState from "../components/EmptyState";

export default function CartPage() {
  const navigate = useNavigate();
  const { user } = useAuthContext();
  const { cart, isLoading, updateQuantity, removeItem, applyCoupon } =
    useCart();
  const [couponCode, setCouponCode] = useState("");
  const [applying, setApplying] = useState(false);

  if (!user) {
    return (
      <div className="space-y-8">
        <SEO
          title="Cart"
          description="Review your MakerHub cart."
          path="/cart"
        />
        <EmptyState
          title="Sign in to view your cart"
          description="Create an account or sign in to add products and checkout."
          action={
            <Link
              to="/login"
              className="inline-flex rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white"
            >
              Sign in
            </Link>
          }
        />
      </div>
    );
  }

  if (isLoading) return <LoadingSpinner />;

  const items = cart?.items || [];
  const shipping = 10;

  const handleCoupon = async () => {
    if (!couponCode) return;
    setApplying(true);
    const result = await applyCoupon(couponCode);
    setApplying(false);
    if (result.success) toast.success("Coupon applied!");
    else toast.error(result.message);
  };

  return (
    <div className="space-y-8">
      <SEO title="Cart" description="Review your MakerHub cart." path="/cart" />
      <SectionTitle
        eyebrow="Cart"
        title="Your cart"
        description="Review items before checkout."
      />

      {items.length === 0 ? (
        <EmptyState
          title="Your cart is empty"
          description="Browse the shop and add components, kits, or resources."
          action={
            <Link
              to="/shop"
              className="inline-flex rounded-full bg-blue-600 px-5 py-3 text-sm font-semibold text-white"
            >
              Browse shop
            </Link>
          }
        />
      ) : (
        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4">
            {items.map((item) => {
              const product = item.product;
              return (
                <div
                  key={item._id || product?._id}
                  className="flex flex-wrap items-center justify-between gap-4 rounded-[2rem] border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900/80"
                >
                  <div>
                    <p className="text-sm text-slate-500">
                      {product?.category}
                    </p>
                    <h3 className="mt-1 text-lg font-semibold text-slate-900 dark:text-white">
                      {product?.name}
                    </h3>
                    <div className="mt-2 flex items-center gap-3">
                      <input
                        type="number"
                        min="1"
                        max={product?.stock || 99}
                        value={item.quantity}
                        onChange={async (e) => {
                          const result = await updateQuantity(
                            item._id,
                            Number(e.target.value),
                          );
                          if (!result.success) toast.error(result.message);
                        }}
                        className="w-16 rounded-xl border border-slate-300 px-2 py-1 text-center bg-white dark:border-slate-700 dark:bg-slate-800/70 text-slate-900 dark:text-white"
                      />
                      <button
                        type="button"
                        onClick={async () => {
                          await removeItem(item._id);
                          toast.success("Item removed");
                        }}
                        className="text-rose-500"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <p className="text-lg font-semibold text-slate-900 dark:text-white">
                    ₹{(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              );
            })}
          </div>
          <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
            <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
              Order summary
            </h3>
            <div className="mt-4 flex gap-2">
              <input
                className="flex-1 rounded-2xl border border-slate-300 px-4 py-2 text-sm bg-white dark:border-slate-700 dark:bg-slate-800/70 text-slate-900 dark:text-white"
                placeholder="Coupon code"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
              />
              <button
                type="button"
                onClick={handleCoupon}
                disabled={applying}
                className="rounded-2xl bg-slate-100 px-4 py-2 text-sm font-medium dark:bg-slate-800/70"
              >
                {applying ? "..." : "Apply"}
              </button>
            </div>
            <div className="mt-6 space-y-4 text-sm text-slate-600 dark:text-slate-400">
              <div className="flex items-center justify-between">
                <span>Subtotal</span>
                <span>₹{cart.subtotal?.toFixed(2)}</span>
              </div>
              {cart.discount > 0 ? (
                <div className="flex items-center justify-between text-emerald-600">
                  <span>Discount</span>
                  <span>-${cart.discount?.toFixed(2)}</span>
                </div>
              ) : null}
              <div className="flex items-center justify-between">
                <span>Shipping</span>
                <span>₹{shipping.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between border-t border-slate-200 pt-3 text-base font-semibold text-slate-900 dark:border-slate-800 dark:text-white">
                <span>Total</span>
                <span>₹{((cart.total || 0) + shipping).toFixed(2)}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => navigate("/checkout")}
              className="mt-6 w-full rounded-full bg-blue-600 px-5 py-3 font-semibold text-white"
            >
              Proceed to checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
