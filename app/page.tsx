import Link from "next/link";

const projects = [
  {
    name: "Magnolia Business Park",
    location: "The Woodlands, TX",
    details: "31,150 SF · 3 Buildings · 16 Units",
    status: "Under Construction — Q2 2026",
  },
  {
    name: "Houston Existing Warehouses",
    location: "North Houston, TX",
    details: "68,536 SF · 4 Buildings · 5 Acres",
    status: "Lease-Up Phase",
  },
  {
    name: "Woodlands Business Park",
    location: "The Woodlands, TX",
    details: "35,000 SF · 4 Buildings · 18 Units",
    status: "Construction Start Q2 2027",
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="bg-gray-900 text-white py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm uppercase tracking-widest text-gray-400 mb-4">Bird Rock Industrial Development</p>
          <h1 className="text-5xl md:text-6xl font-bold leading-tight mb-6">
            Industrial flex built for Texas.
          </h1>
          <p className="text-xl text-gray-300 max-w-2xl mb-10">
            We develop and acquire industrial flex assets in the fastest-growing Texas markets — with active projects in Houston and Corpus Christi, and a focus on quality construction, strong tenants, and long-term value.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/industrial" className="bg-white text-gray-900 px-6 py-3 text-sm font-medium hover:bg-gray-100 transition-colors">
              View Projects
            </Link>
            <Link href="/contact" className="border border-white text-white px-6 py-3 text-sm font-medium hover:bg-white hover:text-gray-900 transition-colors">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* Current Projects */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-12">Current Projects</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((p) => (
              <div key={p.name} className="border border-gray-200 p-8">
                <h3 className="font-semibold text-gray-900 text-lg mb-1">{p.name}</h3>
                <p className="text-sm text-gray-400 mb-4">{p.location}</p>
                <p className="text-sm text-gray-600 mb-4">{p.details}</p>
                <span className="inline-block text-xs bg-gray-100 text-gray-700 px-3 py-1">{p.status}</span>
              </div>
            ))}
          </div>
          <div className="mt-10">
            <Link href="/industrial" className="text-sm font-medium text-gray-900 underline underline-offset-4 hover:text-gray-600 transition-colors">
              See all projects →
            </Link>
          </div>
        </div>
      </section>

      {/* About strip */}
      <section className="bg-gray-50 py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-sm uppercase tracking-widest text-gray-400 mb-3">Principal</p>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Chad Hart</h2>
          <p className="text-gray-600 leading-relaxed mb-6 max-w-2xl">
            Chad Hart is a real estate developer focused on industrial flex development in Texas. Placeholder copy — Lumen will write the real bio here.
          </p>
          <Link href="/about" className="text-sm font-medium text-gray-900 underline underline-offset-4 hover:text-gray-600 transition-colors">
            Learn more →
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Interested in a project?</h2>
          <p className="text-gray-500 mb-8">Investors, prospective tenants, and partners — we'd like to hear from you.</p>
          <Link href="/contact" className="bg-gray-900 text-white px-8 py-4 text-sm font-medium hover:bg-gray-700 transition-colors">
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
