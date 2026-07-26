import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Cpu,
  DraftingCompass,
  Package2,
  Wrench,
  ArrowRight,
} from "lucide-react";
import toast from "react-hot-toast";
import Breadcrumb from "../components/Breadcrumb";
import ServiceCard from "../components/ServiceCard";
import FAQ from "../components/FAQ";
import SEO from "../components/SEO";
import api from "../services/api";
import { useAuthContext } from "../contexts/AuthContext";

const services = [
  {
    title: "Embedded Development",
    description: "Firmware, device logic, and low-level engineering support.",
    icon: Cpu,
    price: 199,
  },
  {
    title: "CAD & Design",
    description: "Mechanical and product design for custom hardware concepts.",
    icon: DraftingCompass,
    price: 149,
  },
  {
    title: "3D Printing",
    description:
      "Fast prototyping and small-batch production with quality control.",
    icon: Package2,
    price: 89,
  },
  {
    title: "Prototype Support",
    description: "End-to-end engineering consulting from concept to launch.",
    icon: Wrench,
    price: 249,
  },
];

const faqs = [
  {
    question: "How fast can I get a quote?",
    answer: "Most requests receive a response within one business day.",
  },
  {
    question: "Do you support custom CAD files?",
    answer: "Yes. We can work from STEP, STL, or reference images.",
  },
  {
    question: "Can I request ongoing support?",
    answer:
      "Absolutely. Many clients use our retainer-style consulting packages.",
  },
];

export default function ServicesPage() {
  const navigate = useNavigate();
  const { user } = useAuthContext();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    serviceType: "Embedded Development",
    description: "",
    budget: 0,
    timeline: "",
  });

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!user) {
      toast.error("Please sign in to submit a service request.");
      navigate("/login");
      return;
    }

    setLoading(true);
    try {
      const { data } = await api.post("/requests/service-requests", form);
      if (data.success) {
        toast.success("Service inquiry submitted!");
        setForm({
          serviceType: "Embedded Development",
          description: "",
          budget: 0,
          timeline: "",
        });
        navigate("/dashboard/services");
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Unable to submit inquiry.");
    } finally {
      setLoading(false);
    }
  };

  const requestQuote = (serviceType) => {
    setForm((prev) => ({ ...prev, serviceType }));
    document
      .getElementById("service-inquiry")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="space-y-8">
      <SEO
        title="Services"
        description="Custom engineering services including embedded development, CAD design, and prototyping."
        path="/services"
      />
      <Breadcrumb items={[{ label: "Services" }]} />

      <div className="rounded-2xl border border-slate-200/50 bg-white/50 p-6 backdrop-blur dark:border-slate-800/50 dark:bg-slate-900/50">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-600 dark:text-cyan-400">
            SERVICES
          </p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900 dark:text-white">
            Custom Engineering Services
          </h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            From embedded system development to 3D printing and prototyping, we
            make collaboration simple.
          </p>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {services.map((service) => (
          <ServiceCard key={service.title} service={service} />
        ))}
      </div>

      <div
        id="service-inquiry"
        className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]"
      >
        <form
          onSubmit={handleSubmit}
          className="overflow-hidden rounded-2xl border border-slate-200/50 bg-white/50 p-6 backdrop-blur dark:border-slate-800/50 dark:bg-slate-900/50"
        >
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">
            Service Inquiry
          </h3>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Share your requirements and our team will help scope the work and
            schedule delivery.
          </p>
          <div className="mt-6 space-y-3">
            <select
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-cyan-500 dark:focus:ring-cyan-500/20"
              value={form.serviceType}
              onChange={(e) =>
                setForm({ ...form, serviceType: e.target.value })
              }
            >
              {services.map((s) => (
                <option key={s.title} value={s.title}>
                  {s.title}
                </option>
              ))}
            </select>
            <textarea
              className="min-h-28 w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-cyan-500 dark:focus:ring-cyan-500/20"
              placeholder="Describe your requirement"
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              required
            />
            <input
              type="number"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-cyan-500 dark:focus:ring-cyan-500/20"
              placeholder="Budget (₹)"
              value={form.budget || ""}
              onChange={(e) =>
                setForm({ ...form, budget: Number(e.target.value) })
              }
            />
            <input
              type="text"
              className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-slate-700 dark:bg-slate-800 dark:text-white dark:focus:border-cyan-500 dark:focus:ring-cyan-500/20"
              placeholder="Timeline (e.g., 2 weeks)"
              value={form.timeline}
              onChange={(e) => setForm({ ...form, timeline: e.target.value })}
            />
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-blue-600 px-5 py-3 font-semibold text-white transition enabled:hover:bg-blue-700 disabled:opacity-50 dark:bg-cyan-600 dark:enabled:hover:bg-cyan-700"
            >
              {loading ? "Sending..." : "Send Inquiry"}
            </button>
          </div>
        </form>
        <div className="overflow-hidden rounded-2xl border border-slate-200/50 bg-white/50 p-6 backdrop-blur dark:border-slate-800/50 dark:bg-slate-900/50">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">
            Frequently Asked Questions
          </h3>
          <div className="mt-6">
            <FAQ items={faqs} />
          </div>
        </div>
      </div>
    </div>
  );
}
