export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <div className="mb-12">
        <p className="text-sm uppercase tracking-widest text-gray-400 mb-3">Principal</p>
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Chad Hart</h1>
        <p className="text-xl text-gray-500 leading-relaxed">
          Industrial developer and investor focused on building quality flex assets in Texas's fastest-growing markets.
        </p>
      </div>

      <div className="space-y-6 text-gray-600 leading-relaxed text-lg">
        <p>
          Chad Hart is the founder of Bird Rock Industrial Development, focused on ground-up industrial flex construction and value-add acquisitions across Texas.
        </p>
        <p>
          Placeholder paragraph — Lumen will write the real bio here.
        </p>
        <p>
          Placeholder paragraph — more background, philosophy, approach, whatever Chad wants here.
        </p>
      </div>

      <div className="mt-16 grid md:grid-cols-3 gap-6 text-center">
        {[
          { stat: "3", label: "Active industrial projects" },
          { stat: "134K+ SF", label: "Under development" },
          { stat: "Texas", label: "Primary market" },
        ].map((s) => (
          <div key={s.label} className="border border-gray-200 p-8">
            <p className="text-3xl font-bold text-gray-900 mb-2">{s.stat}</p>
            <p className="text-sm text-gray-500">{s.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
