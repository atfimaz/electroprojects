import SEO from '../components/SEO';

export default function AboutPage() {
  return (
    <div className="space-y-8">
      <SEO title="About" description="Learn about MakerHub's mission to empower engineers, makers, and product teams." path="/about" />
      <div className="rounded-[2rem] border border-white/10 bg-slate-900/70 p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-brand-400">About</p>
        <h1 className="mt-3 text-3xl font-semibold text-white">Built for the next generation of makers.</h1>
        <p className="mt-4 max-w-3xl text-lg text-slate-400">MakerHub brings together engineering products, educational content, and professional services so inventors can move from idea to production with confidence.</p>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {['Mission', 'Vision', 'Team'].map((item) => (
          <div key={item} className="rounded-[2rem] border border-white/10 bg-slate-900/80 p-6">
            <h2 className="text-xl font-semibold text-white">{item}</h2>
            <p className="mt-3 text-slate-400">Thoughtful infrastructure for engineering education, rapid prototyping, and startup growth.</p>
          </div>
        ))}
      </div>
    </div>
  );
}
