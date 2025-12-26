export default function PlatformPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-6 py-12 space-y-16">

        {/* Header */}
        <section>
          <h1 className="text-3xl font-bold tracking-tight mb-4">Platform Architecture</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
            Kasparro operates as a unidirectional pipeline that ingests external search data, normalizes it into a semantic context, applies specialized audit logic, and outputs structured intelligence for optimization.
          </p>
        </section>

        {/* Inputs */}
        <section className="space-y-6">
          <div className="border-l-4 border-blue-500 pl-4 py-1">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white uppercase tracking-widest text-sm">Inputs</h2>
            <p className="text-sm text-gray-500 font-mono mt-1">What Data Kasparro Consumes</p>
          </div>
          <ul className="grid md:grid-cols-2 gap-4">
            <li className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
              <span className="font-semibold block mb-1">Visual Search Results (SERP)</span>
              <span className="text-sm text-gray-600 dark:text-gray-400">Traditional ranking data that feeds LLM grounding.</span>
            </li>
            <li className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
              <span className="font-semibold block mb-1">Knowledge Graph Entities</span>
              <span className="text-sm text-gray-600 dark:text-gray-400">Relationships defined in Google Knowledge Graph and Wikidata.</span>
            </li>
            <li className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
              <span className="font-semibold block mb-1">Brand Documentation</span>
              <span className="text-sm text-gray-600 dark:text-gray-400">Official specs, whitepapers, and structured data (JSON-LD).</span>
            </li>
            <li className="bg-gray-50 dark:bg-gray-800 p-4 rounded-lg">
              <span className="font-semibold block mb-1">Competitor Content</span>
              <span className="text-sm text-gray-600 dark:text-gray-400">Comparative baseline data from peer organizations.</span>
            </li>
          </ul>
        </section>

        {/* Process */}
        <section className="space-y-6">
          <div className="border-l-4 border-indigo-500 pl-4 py-1">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white uppercase tracking-widest text-sm">Process</h2>
            <p className="text-sm text-gray-500 font-mono mt-1">AI Audit Modules</p>
          </div>
          <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
            The core engine runs seven distinct analysis modules in parallel. Instead of scraping for keywords, these modules prompt-engineer simulated queries against multiple LLM endpoints. The responses are parsed to measure entity recognition, sentiment alignment, and factual accuracy. This process reconstructs the "black box" of how an AI perceives the brand.
          </p>
        </section>

        {/* Outputs */}
        <section className="space-y-6">
          <div className="border-l-4 border-emerald-500 pl-4 py-1">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white uppercase tracking-widest text-sm">Outputs</h2>
            <p className="text-sm text-gray-500 font-mono mt-1">What Brands Receive</p>
          </div>
          <ul className="space-y-3">
            <li className="flex items-start">
              <span className="text-emerald-500 mr-2">▸</span>
              <span className="text-gray-700 dark:text-gray-300"><strong>Visibility Scores:</strong> 0-100 ratings for Brand Health and Share of Voice.</span>
            </li>
            <li className="flex items-start">
              <span className="text-emerald-500 mr-2">▸</span>
              <span className="text-gray-700 dark:text-gray-300"><strong>Entity Maps:</strong> Visualizations of semantic relationships and disconnected nodes.</span>
            </li>
            <li className="flex items-start">
              <span className="text-emerald-500 mr-2">▸</span>
              <span className="text-gray-700 dark:text-gray-300"><strong>Correction Protocols:</strong> Specific structured data schematics to fix hallucinations.</span>
            </li>
            <li className="flex items-start">
              <span className="text-emerald-500 mr-2">▸</span>
              <span className="text-gray-700 dark:text-gray-300"><strong>Trend Analysis:</strong> Historical tracking of sentiment and citation frequency over time.</span>
            </li>
          </ul>
        </section>

        {/* Differentiation */}
        <section className="bg-gray-900 dark:bg-gray-800 text-gray-100 p-8 rounded-xl">
          <h3 className="text-lg font-bold mb-3">Differentiation</h3>
          <p className="text-sm leading-relaxed text-gray-300">
            Traditional tools like Ahrefs or SEMrush analyze the <span className="text-white font-medium">link graph</span> to predict web rankings. Kasparro analyzes the <span className="text-white font-medium">semantic graph</span> to predict generative output. Where traditional SEO fixes meta tags for crawlers, Kasparro fixes entity relationships for transformers.
          </p>
        </section>

      </div>
    </main>
  );
}
