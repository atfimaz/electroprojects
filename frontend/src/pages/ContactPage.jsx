import { useState } from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Mail, Phone, MapPin } from "lucide-react";
import api from "../services/api";
import SEO from "../components/SEO";
import { contactSchema } from "../utils/validation";

export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (form) => {
    const parsed = contactSchema.safeParse(form);
    if (!parsed.success) {
      toast.error(parsed.error.errors[0]?.message || "Invalid form");
      return;
    }

    setLoading(true);
    try {
      const { data } = await api.post("/site/contact", parsed.data);
      if (data.success) {
        toast.success("Message sent successfully!");
        reset();
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to send message.");
    } finally {
      setLoading(false);
    }
  };

  const contactInfo = [
    { icon: Mail, label: "Email", value: "support@electroproject.com" },
    { icon: Phone, label: "Phone", value: "+1 (555) 000-0000" },
    { icon: MapPin, label: "Location", value: "San Francisco, CA" },
  ];

  return (
    <div className="space-y-16">
      <SEO
        title="Contact"
        description="Connect with ElectroProject team for product, service, and education support."
        path="/contact"
      />

      {/* Hero Section */}
      <div className="rounded-2xl border border-slate-200/60 bg-gradient-to-br from-blue-50/50 to-cyan-50/50 p-8 backdrop-blur dark:border-slate-800/60 dark:from-slate-900/50 dark:to-slate-950/50 sm:p-12">
        <p className="text-sm font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
          Get In Touch
        </p>
        <h1 className="mt-4 text-4xl font-bold text-slate-900 dark:text-white sm:text-5xl">
          Connect with the ElectroProject team.
        </h1>
        <p className="mt-6 max-w-3xl text-lg text-slate-600 dark:text-slate-300">
          Questions about products, services, or education? We're here to help
          you get started and support your success.
        </p>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Contact Info Cards */}
        <div className="space-y-6 lg:col-span-1">
          {contactInfo.map((info, index) => {
            const Icon = info.icon;
            return (
              <div
                key={index}
                className="rounded-xl border border-slate-200/60 bg-white/50 p-6 backdrop-blur dark:border-slate-800/60 dark:bg-slate-900/40"
              >
                <div className="inline-flex rounded-lg bg-blue-100 p-3 dark:bg-blue-500/20">
                  <Icon className="h-6 w-6 text-blue-600 dark:text-cyan-400" />
                </div>
                <h3 className="mt-4 font-semibold text-slate-900 dark:text-white">
                  {info.label}
                </h3>
                <p className="mt-2 text-slate-600 dark:text-slate-400">
                  {info.value}
                </p>
              </div>
            );
          })}
        </div>

        {/* Contact Form */}
        <div className="rounded-2xl border border-slate-200/60 bg-white/70 p-8 backdrop-blur dark:border-slate-800/60 dark:bg-slate-900/40 lg:col-span-2">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Your Name
                </label>
                <input
                  type="text"
                  placeholder="John Doe"
                  {...register("name")}
                  className="mt-2 w-full rounded-lg border border-slate-200/60 bg-white/50 px-4 py-3 text-slate-900 placeholder-slate-400 transition focus:border-blue-400 focus:outline-none dark:border-slate-800/60 dark:bg-slate-950/40 dark:text-white dark:placeholder-slate-500 dark:focus:border-cyan-400"
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.name.message}
                  </p>
                )}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="you@example.com"
                  {...register("email")}
                  className="mt-2 w-full rounded-lg border border-slate-200/60 bg-white/50 px-4 py-3 text-slate-900 placeholder-slate-400 transition focus:border-blue-400 focus:outline-none dark:border-slate-800/60 dark:bg-slate-950/40 dark:text-white dark:placeholder-slate-500 dark:focus:border-cyan-400"
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-500">
                    {errors.email.message}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                Subject
              </label>
              <input
                type="text"
                placeholder="How can we assist?"
                {...register("subject")}
                className="mt-2 w-full rounded-lg border border-slate-200/60 bg-white/50 px-4 py-3 text-slate-900 placeholder-slate-400 transition focus:border-blue-400 focus:outline-none dark:border-slate-800/60 dark:bg-slate-950/40 dark:text-white dark:placeholder-slate-500 dark:focus:border-cyan-400"
              />
              {errors.subject && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.subject.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                Message
              </label>
              <textarea
                placeholder="Tell us more about your inquiry..."
                rows="5"
                {...register("message")}
                className="mt-2 w-full rounded-lg border border-slate-200/60 bg-white/50 px-4 py-3 text-slate-900 placeholder-slate-400 transition focus:border-blue-400 focus:outline-none dark:border-slate-800/60 dark:bg-slate-950/40 dark:text-white dark:placeholder-slate-500 dark:focus:border-cyan-400"
              />
              {errors.message && (
                <p className="mt-1 text-sm text-red-500">
                  {errors.message.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition enabled:hover:bg-blue-700 disabled:opacity-60 dark:bg-cyan-600 dark:enabled:hover:bg-cyan-700"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
