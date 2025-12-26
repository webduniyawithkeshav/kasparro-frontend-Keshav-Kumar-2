export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans transition-colors duration-300">
      <div className="max-w-3xl mx-auto px-6 py-12 md:py-20 space-y-20">

        {/* Mission */}
        <section>
          <span className="text-indigo-600 dark:text-indigo-400 font-semibold tracking-wide uppercase text-xs">Mission</span>
          <h1 className="mt-3 text-3xl font-bold tracking-tight">
            To provide engineering teams and marketers with the observability layer needed to manage brand reputation in the age of generative search.
          </h1>
        </section>

        {/* Philosophy */}
        <section className="space-y-8">
          <h2 className="text-xl font-bold border-b border-gray-100 dark:border-gray-800 pb-2">Product Philosophy</h2>
          <div className="space-y-6">
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">Deterministic Metrics for Probabilistic Systems</h3>
              <p className="mt-1 text-gray-600 dark:text-gray-400 leading-relaxed">We turn non-deterministic LLM outputs into trackable, reliable data points.</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">No Black Boxes</h3>
              <p className="mt-1 text-gray-600 dark:text-gray-400 leading-relaxed">We show exactly how scores are derived, tracing back to the specific inputs and model responses.</p>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">Engineering First</h3>
              <p className="mt-1 text-gray-600 dark:text-gray-400 leading-relaxed">We build for developers and data scientists, prioritizing APIs, structured exports, and composability over marketing fluff.</p>
            </div>
          </div>
        </section>

        {/* Vision */}
        <section className="bg-gray-50 dark:bg-gray-800 p-8 rounded-2xl">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Vision for AI-First Search</h2>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
            Search is transitioning from an index-and-retrieve model to a generate-and-synthesize model. As users shift from querying search bars to conversing with agents, the mechanism of discovery changes fundamentally.
          </p>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed font-medium">
            Brands that cannot be understood by an LLM will be invisible. Kasparro builds the infrastructure to ensure your brand remains discoverable in this new paradigm.
          </p>
        </section>

      </div>
    </main>
  );
}
