import SEO from "../components/SEO";

export default function AboutPage() {
  return (
    <div className="space-y-16">
      <SEO
        title="About"
        description="Learn about ElectroProject's mission to empower engineers, makers, and product teams."
        path="/about"
      />

      {/* Hero Section */}
      <div className="rounded-2xl border border-slate-200/60 bg-gradient-to-br from-blue-50/50 to-cyan-50/50 p-8 backdrop-blur dark:border-slate-800/60 dark:from-slate-900/50 dark:to-slate-950/50 sm:p-12">
        <p className="text-sm font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
          About Us
        </p>
        <h1 className="mt-4 text-4xl font-bold text-slate-900 dark:text-white sm:text-5xl">
          Built for the next generation of makers.
        </h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">
          ElectroProject brings together engineering products, educational
          content, and professional services so inventors can move from idea to
          production with confidence.
        </p>
      </div>

      {/* Mission, Vision, Team Cards */}
      <div className="grid gap-6 md:grid-cols-3">
        {[
          {
            title: "Mission",
            desc: "Empower engineers and makers worldwide with premium tools, resources, and community.",
          },
          {
            title: "Vision",
            desc: "Become the trusted platform where innovation meets excellence in electronics and engineering.",
          },
          {
            title: "Team",
            desc: "Passionate technologists committed to supporting your success from concept to creation.",
          },
        ].map((item) => (
          <div
            key={item.title}
            className="group rounded-2xl border border-slate-200/60 bg-white/50 p-6 backdrop-blur transition hover:border-blue-300/60 hover:shadow-lg dark:border-slate-800/60 dark:bg-slate-900/40 dark:hover:border-cyan-400/40 dark:hover:shadow-lg dark:hover:shadow-cyan-500/10 sm:p-8"
          >
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
              {item.title}
            </h2>
            <p className="mt-4 text-slate-600 dark:text-slate-300">
              {item.desc}
            </p>
          </div>
        ))}
      </div>

      {/* Values Section */}
      <div>
        <p className="text-sm font-semibold uppercase tracking-widest text-cyan-600 dark:text-cyan-400">
          Our Values
        </p>
        <h2 className="mt-3 text-3xl font-bold text-slate-900 dark:text-white">
          What drives us forward
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {[
            {
              title: "Quality",
              desc: "We carefully curate every product and service to ensure excellence.",
            },
            {
              title: "Innovation",
              desc: "We embrace cutting-edge technology and continuous improvement.",
            },
            {
              title: "Community",
              desc: "We foster connections between makers, engineers, and innovators.",
            },
            {
              title: "Sustainability",
              desc: "We promote responsible practices in electronics and engineering.",
            },
          ].map((value) => (
            <div
              key={value.title}
              className="rounded-xl border border-slate-200/60 bg-white/40 p-6 backdrop-blur dark:border-slate-800/60 dark:bg-slate-950/40"
            >
              <h3 className="font-bold text-slate-900 dark:text-white">
                {value.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
                {value.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
