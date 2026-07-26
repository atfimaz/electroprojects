import { motion } from "framer-motion";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import SectionTitle from "../components/SectionTitle";
import SEO from "../components/SEO";
import LoadingSpinner from "../components/LoadingSpinner";
import api from "../services/api";
import { useCart } from "../hooks/useCart";
import { useAuthContext } from "../contexts/AuthContext";
import { checkoutSchema } from "../utils/validation";
import { openRazorpayCheckout } from "../utils/razorpay";
import { useQueryClient } from "@tanstack/react-query";

export default function CheckoutPage() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { user } = useAuthContext();
  const { cart, isLoading } = useCart();

  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
    setValue,
    setError,
  } = useForm({
    defaultValues: {
      name: user?.name || "",
      email: user?.email || "",
      address: "",
      city: "",
      zip: "",
    },
  });

  useEffect(() => {
    if (user) {
      setValue("name", user.name || "");
      setValue("email", user.email || "");
    }
  }, [user, setValue]);

  const onSubmit = async (form) => {
    const parsed = checkoutSchema.safeParse(form);
    if (!parsed.success) {
      const firstError = parsed.error.issues?.[0] ?? parsed.error.errors?.[0];
      const fieldName =
        typeof firstError?.path?.[0] === "string" ? firstError.path[0] : "root";

      if (fieldName === "root") {
        toast.error(
          firstError?.message || "Please review your checkout details.",
        );
      } else {
        setError(fieldName, {
          type: "validation",
          message: firstError.message,
        });
      }
      return;
    }

    try {
      const { data } = await api.post("/orders", {
        shippingAddress: parsed.data,
      });
      if (!data.success) return;

      await openRazorpayCheckout({
        keyId: data.razorpayKeyId,
        order: data.order,
        payment: data.payment,
        user,
        onSuccess: async ({ orderId, paymentId, signature }) => {
          try {
            await api.post("/orders/verify-payment", {
              orderId,
              paymentId,
              signature,
            });
            await queryClient.invalidateQueries({ queryKey: ["cart"] });
            await queryClient.invalidateQueries({ queryKey: ["orders"] });
            toast.success("Payment successful!");
            navigate("/dashboard/orders");
          } catch (error) {
            toast.error(
              error.response?.data?.message || "Payment verification failed",
            );
          }
        },
        onFailure: (error) => {
          toast.error(error.message || "Payment failed");
        },
      });
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to create order.");
    }
  };

  if (isLoading) return <LoadingSpinner />;

  const items = cart?.items || [];
  const shipping = 10;
  const total = (cart?.total || 0) + shipping;

  if (items.length === 0) {
    return (
      <div className="text-center">
        <SEO
          title="Checkout"
          description="Complete your MakerHub order securely."
          path="/checkout"
        />
        <p className="text-slate-600">Your cart is empty.</p>
        <button
          type="button"
          onClick={() => navigate("/shop")}
          className="mt-4 rounded-full bg-blue-600 px-5 py-3 text-white"
        >
          Browse shop
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <SEO
        title="Checkout"
        description="Complete your MakerHub order securely."
        path="/checkout"
      />
      <SectionTitle
        eyebrow="Checkout"
        title="Complete your order"
        description="Fast, transparent, and secure checkout for components, kits, and services."
        centered
      />
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]"
      >
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900/80"
        >
          <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
            Shipping details
          </h3>
          <div className="mt-6 space-y-4">
            <div>
              <input
                className="w-full rounded-2xl border border-slate-300 px-4 py-3 bg-white text-slate-900 outline-none dark:border-slate-700 dark:bg-slate-800/70 dark:text-white"
                placeholder="Full name"
                {...register("name")}
              />
            </div>
            <div>
              <input
                className="w-full rounded-2xl border border-slate-300 px-4 py-3 bg-white text-slate-900 outline-none dark:border-slate-700 dark:bg-slate-800/70 dark:text-white"
                placeholder="Email"
                type="email"
                {...register("email")}
              />
            </div>
            <div>
              <input
                className="w-full rounded-2xl border border-slate-300 px-4 py-3 bg-white text-slate-900 outline-none dark:border-slate-700 dark:bg-slate-800/70 dark:text-white"
                placeholder="Address"
                {...register("address")}
              />
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <input
                  className="w-full rounded-2xl border border-slate-300 px-4 py-3 bg-white text-slate-900 outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  placeholder="City"
                  {...register("city")}
                />
              </div>
              <div>
                <input
                  className="w-full rounded-2xl border border-slate-300 px-4 py-3 bg-white text-slate-900 outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-white"
                  placeholder="ZIP code"
                  {...register("zip")}
                />
              </div>
            </div>
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="mt-6 w-full rounded-full bg-blue-600 px-5 py-3 font-semibold text-white disabled:opacity-60"
          >
            {isSubmitting ? "Processing..." : "Pay now"}
          </button>
        </form>
        <div className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm dark:border-slate-800 dark:bg-slate-900/80">
          <h3 className="text-xl font-semibold text-slate-900 dark:text-white">
            Order summary
          </h3>
          <div className="mt-6 space-y-4 text-sm text-slate-600 dark:text-slate-400">
            {items.map((item) => (
              <div
                key={item._id || item.product?._id}
                className="flex items-center justify-between"
              >
                <span>
                  {item.product?.name} × {item.quantity}
                </span>
                <span>₹{(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            {cart.discount > 0 ? (
              <div className="flex justify-between text-emerald-600">
                <span>Discount</span>
                <span>-₹{cart.discount.toFixed(2)}</span>
              </div>
            ) : null}
            <div className="flex items-center justify-between">
              <span>Shipping</span>
              <span>₹{shipping.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between border-t border-slate-200 pt-3 text-base font-semibold text-slate-900 dark:border-slate-800 dark:text-white">
              <span>Total</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
