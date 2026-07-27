import { useState } from "react";
import { ArrowRight } from "lucide-react";
import toast from "react-hot-toast";
import api from "../services/api";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!email) return;

    setLoading(true);
    try {
      const { data } = await api.post("/site/newsletter", { email });
      if (data.success) {
        toast.success("Subscribed successfully!");
        setEmail("");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to subscribe.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200/50 bg-gradient-to-r from-blue-600 to-cyan-500 p-8 shadow-[0_20px_60px_rgba(37,99,235,0.2)] dark:border-slate-800/50 dark:from-cyan-600 dark:to-blue-600">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-xl">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-white/80">
            Stay in the loop
          </p>
          <h3 className="mt-3 text-3xl font-bold text-white">
            New project kits every week.
          </h3>
          <p className="mt-2 text-white/80">
            Get notified for new FYP kits, restocks, and student-batch
            discounts. No spam — just useful stuff.
          </p>
        </div>
        <form
          onSubmit={handleSubmit}
          className="flex w-full max-w-md flex-col gap-3 sm:flex-row"
        >
          <input
            className="w-full rounded-full border border-white/30 bg-white/20 px-4 py-3 text-white placeholder:text-white/60 outline-none transition backdrop-blur focus:border-white/50 focus:bg-white/30"
            placeholder="Enter your email"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
          <button
            type="submit"
            disabled={loading}
            className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-blue-600 transition hover:bg-slate-100 disabled:opacity-60 dark:bg-slate-900 dark:text-cyan-400 dark:hover:bg-slate-800"
          >
            {loading ? "Subscribing..." : "Subscribe"}{" "}
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
