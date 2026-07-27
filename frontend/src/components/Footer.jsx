import { Link } from "react-router-dom";
import { ArrowRight, Github, Instagram, Linkedin, Mail, MessageCircle } from "lucide-react";

function LogoIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 48 48"
      fill="none"
      className="h-8 w-8 flex-shrink-0"
      style={{ display: "block" }}
      aria-hidden="true"
    >
      <ellipse cx="24" cy="24" rx="22" ry="8" stroke="#4e94e8" strokeWidth="2.2" fill="none" transform="rotate(-50 24 24)" />
      <ellipse cx="24" cy="24" rx="22" ry="8" stroke="#4e94e8" strokeWidth="2.2" fill="none" transform="rotate(50 24 24)" />
      <ellipse cx="24" cy="24" rx="22" ry="8" stroke="#4e94e8" strokeWidth="2.2" fill="none" />
      <circle cx="24" cy="24" r="5" fill="#2563eb" />
      <circle cx="24" cy="24" r="2.5" fill="#93c5fd" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="border-t border-slate-200/50 bg-white/50 backdrop-blur dark:border-slate-800/50 dark:bg-slate-950/50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4 lg:gap-12">
          <div className="md:col-span-2">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <LogoIcon />
              <span className="text-lg font-bold text-slate-900 dark:text-white">ElectroProject</span>
            </Link>
            <p className="mt-1 text-xs font-medium text-slate-400 dark:text-slate-500">
              Made by students, for students.
            </p>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400">
              Everything you need for your college project — components, kits,
              3D printing, and expert help. All in one place.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-slate-300 p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-slate-300 p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-slate-300 p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="mailto:support@electroproject.com"
                className="rounded-lg border border-slate-300 p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
              >
                <Mail className="h-5 w-5" />
              </a>
              <a
                href="https://wa.me/91XXXXXXXXXX"
                target="_blank"
                rel="noreferrer"
                className="rounded-lg border border-slate-300 p-2 text-slate-600 transition hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              Explore
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link
                  to="/shop"
                  className="transition hover:text-blue-600 dark:hover:text-cyan-400"
                >
                  Shop
                </Link>
              </li>
              <li>
                <Link
                  to="/learning"
                  className="transition hover:text-blue-600 dark:hover:text-cyan-400"
                >
                  Learning
                </Link>
              </li>
              <li>
                <Link
                  to="/services"
                  className="transition hover:text-blue-600 dark:hover:text-cyan-400"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  to="/projects"
                  className="transition hover:text-blue-600 dark:hover:text-cyan-400"
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link
                  to="/blog"
                  className="transition hover:text-blue-600 dark:hover:text-cyan-400"
                >
                  Blog
                </Link>
              </li>
              <li>
                <Link
                  to="/community"
                  className="transition hover:text-blue-600 dark:hover:text-cyan-400"
                >
                  Community
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white">
              Support
            </h4>
            <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link
                  to="/about"
                  className="transition hover:text-blue-600 dark:hover:text-cyan-400"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="transition hover:text-blue-600 dark:hover:text-cyan-400"
                >
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  to="/policies/shipping"
                  className="transition hover:text-blue-600 dark:hover:text-cyan-400"
                >
                  Shipping
                </Link>
              </li>
              <li>
                <Link
                  to="/policies/returns"
                  className="transition hover:text-blue-600 dark:hover:text-cyan-400"
                >
                  Returns
                </Link>
              </li>
              <li>
                <Link
                  to="/policies/privacy"
                  className="transition hover:text-blue-600 dark:hover:text-cyan-400"
                >
                  Privacy
                </Link>
              </li>
              <li>
                <Link
                  to="/policies/terms"
                  className="transition hover:text-blue-600 dark:hover:text-cyan-400"
                >
                  Terms
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-200/50 pt-8 dark:border-slate-800/50">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-slate-600 dark:text-slate-400">
              © {new Date().getFullYear()} ElectroProject. All rights reserved.
            </p>
            <Link
              to="/register"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-cyan-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:from-blue-700 hover:to-cyan-700 dark:from-cyan-600 dark:to-blue-600 dark:hover:from-cyan-700 dark:hover:to-blue-700"
            >
              Join Now <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
