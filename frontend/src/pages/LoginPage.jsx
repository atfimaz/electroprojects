import { useState } from "react";
import {
  Link,
  Navigate,
  useLocation,
  useNavigate,
  useSearchParams,
} from "react-router-dom";
import { useForm } from "react-hook-form";
import api from "../services/api";
import SEO from "../components/SEO";
import { useAuthContext } from "../contexts/AuthContext";
import { loginSchema } from "../utils/validation";
import LoadingSpinner from "../components/LoadingSpinner";

function getDefaultHome(role) {
  return role === "admin" ? "/admin" : "/dashboard";
}

function getPostLoginPath({ searchParams, location, role }) {
  const redirectParam = searchParams.get("redirect");
  if (
    redirectParam &&
    redirectParam.startsWith("/") &&
    !redirectParam.startsWith("//")
  ) {
    return redirectParam;
  }

  const from = location.state?.from;
  if (from?.pathname) {
    return `${from.pathname}${from.search || ""}`;
  }

  return getDefaultHome(role);
}

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const { user, loading, setUser } = useAuthContext();
  const [error, setError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm();

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-slate-950">
        <LoadingSpinner />
      </div>
    );
  }

  if (user) {
    return <Navigate to={getDefaultHome(user.role)} replace />;
  }

  const onSubmit = async (form) => {
    setError("");
    const parsed = loginSchema.safeParse(form);
    if (!parsed.success) {
      const issue = parsed.error.issues?.[0] || parsed.error.errors?.[0];
      setError(issue?.message || "Invalid form");
      return;
    }

    try {
      const { data } = await api.post("/auth/login", parsed.data);
      if (data.success) {
        localStorage.setItem("token", data.token);
        setUser(data.user);
        navigate(
          getPostLoginPath({ searchParams, location, role: data.user.role }),
          { replace: true },
        );
      }
    } catch (err) {
      setError(err.response?.data?.message || "Unable to sign in.");
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 px-4 py-12 dark:bg-slate-950">
      <SEO
        title="Login"
        description="Sign in to MakerHub to manage orders, downloads, and saved projects."
        path="/login"
      />
      <div className="w-full max-w-md rounded-[2rem] border border-white/10 bg-white/90 p-8 shadow-soft dark:bg-slate-900/80">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
          Access
        </p>
        <h1 className="mt-3 text-3xl font-semibold text-slate-900 dark:text-white">
          Sign in to MakerHub
        </h1>
        <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
          Customers open their account workspace. Admins open the admin panel.
        </p>
        <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-4">
          <input
            className="w-full rounded-2xl border border-white/10 bg-white dark:bg-slate-950/70 px-4 py-3 text-slate-900 dark:text-white outline-none"
            placeholder="Email"
            {...register("email")}
          />
          <input
            className="w-full rounded-2xl border border-white/10 bg-white dark:bg-slate-950/70 px-4 py-3 text-slate-900 dark:text-white outline-none"
            placeholder="Password"
            type="password"
            {...register("password")}
          />
          {error ? <p className="text-sm text-rose-400">{error}</p> : null}
          <button
            disabled={isSubmitting}
            className="w-full rounded-full bg-blue-600 px-5 py-3 font-semibold text-white disabled:opacity-60"
          >
            Sign In
          </button>
        </form>
        <p className="mt-6 text-sm text-slate-600 dark:text-slate-400">
          New here?{" "}
          <Link to="/register" className="text-cyan-400">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
