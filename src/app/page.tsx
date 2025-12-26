import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-6 py-8 md:py-16 space-y-12">

        {/* Hero Section */}
        <section className="space-y-6">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
            The first SEO platform engineered to audit and optimize brand visibility in AI search engines.
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl leading-relaxed">
            Traditional SEO tools cannot see how LLMs perceive your brand; Kasparro reveals your standing in ChatGPT, Gemini, and Perplexity.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link
              href="/app/dashboard"
              className="inline-flex items-center justify-center px-6 py-3 text-base font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 duration-200"
            >
              View Dashboard
              <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
            </Link>
          </div>
        </section>

        {/* Comparison Section */}
        <section className="border-t border-gray-100 dark:border-gray-800 pt-8 space-y-8">
          <div className="space-y-3">
            <h2 className="text-2xl font-bold tracking-tight">Why AI-SEO is Different</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl">
              AI-first search systems evaluate brands very differently than traditional search engines.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-2">
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">Ranking vs. Citation</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">Traditional SEO optimizes for 10 blue links; AI-SEO optimizes for citations and inclusion in generated answers.</p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">Keywords vs. Context</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">Traditional SEO relies on keyword volume; AI-SEO relies on semantic context and entity relationships.</p>
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">Traffic vs. Mindshare</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">Traditional SEO measures clicks; AI-SEO measures share of voice in conversational outputs.</p>
            </div>
          </div>
        </section>

        {/* Core Modules Overview */}
        <section className="space-y-8">
          <h2 className="text-2xl font-bold tracking-tight">Core Modules</h2>
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-8">
            <div className="space-y-1">
              <h4 className="font-medium text-gray-900">AI Visibility Score</h4>
              <p className="text-sm text-gray-600">Quantifies the frequency of brand mentions across major LLM outputs for relevant queries.</p>
            </div>
            <div className="space-y-1">
              <h4 className="font-medium text-gray-900">Sentiment Analysis</h4>
              <p className="text-sm text-gray-600">Evaluates the qualitative tone (positive, negative, neutral) of AI-generated descriptions.</p>
            </div>
            <div className="space-y-1">
              <h4 className="font-medium text-gray-900">Citation Integrity</h4>
              <p className="text-sm text-gray-600">Verifies that brand facts and specifications are accurately reproduced by the model.</p>
            </div>
            <div className="space-y-1">
              <h4 className="font-medium text-gray-900">Competitor Share</h4>
              <p className="text-sm text-gray-600">Compares your entity presence against direct competitors in the same semantic space.</p>
            </div>
            <div className="space-y-1">
              <h4 className="font-medium text-gray-900">Gaps & Hallucinations</h4>
              <p className="text-sm text-gray-600">Identifies missing product data or fabricated information in model responses.</p>
            </div>
            <div className="space-y-1">
              <h4 className="font-medium text-gray-900">Contextual Associations</h4>
              <p className="text-sm text-gray-600">Maps the entities and topics most frequently linked to your brand.</p>
            </div>
            <div className="space-y-1">
              <h4 className="font-medium text-gray-900">Recommendation Engine</h4>
              <p className="text-sm text-gray-600">Prioritizes semantic adjustments to structural data and content to improve AI alignment.</p>
            </div>
          </div>
        </section>

        {/* Pipeline Sketch */}
        <section className="bg-gray-50 rounded-xl p-8 space-y-4">
          <h2 className="text-lg font-bold text-gray-900">How Kasparro Works</h2>
          <div className="flex flex-col md:flex-row items-start md:items-center gap-4 text-sm font-mono text-gray-700">
            <span>Data Sources</span>
            <span className="hidden md:inline text-gray-400">→</span>
            <span className="md:hidden">↓</span>
            <span>Kasparro AI Audit Core</span>
            <span className="hidden md:inline text-gray-400">→</span>
            <span className="md:hidden">↓</span>
            <span>Actionable Intelligence</span>
          </div>
        </section>

      </div>
    </main>
  );
}
