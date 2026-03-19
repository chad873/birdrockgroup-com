import Link from "next/link";
import Image from "next/image";

const projects = [
  {
    name: "Magnolia Business Park",
    location: "The Woodlands, TX",
    details: "31,150 SF · 3 Buildings · 16 Units",
    status: "Under Construction — Q2 2026",
    img: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=800&q=80",
  },
  {
    name: "Houston Existing Warehouses",
    location: "North Houston, TX",
    details: "68,536 SF · 4 Buildings · 5 Acres",
    status: "Lease-Up Phase",
    img: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&q=80",
  },
  {
    name: "Woodlands Business Park",
    location: "The Woodlands, TX",
    details: "35,000 SF · 4 Buildings · 18 Units",
    status: "Construction Start Q2 2027",
    img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
  },
];

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="relative h-[85vh] min-h-[600px] flex items-end">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=1800&q=85"
            alt="Industrial development"
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-black/55" />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-6 pb-16 w-full">
          <p className="text-xs uppercase tracking-widest text-gray-400 mb-4">Bird Rock Industrial Development</p>
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-white leading-tight mb-6 max-w-3xl" style={{ color: "white" }}>
            Industrial flex built for Texas.
          </h1>
          <p className="text-gray-200 text-lg max-w-xl mb-8 leading-relaxed">
            We develop and acquire industrial flex assets in the fastest-growing Texas markets — with active projects in Houston and Corpus Christi.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link href="/industrial" className="bg-[#1b4073] text-white px-6 py-3 text-sm font-medium hover:bg-[#163560] transition-colors">
              View Projects
            </Link>
            <Link href="/contact" className="border border-white text-white px-6 py-3 text-sm font-medium hover:bg-white hover:text-black transition-colors">
              Get in Touch
            </Link>
          </div>
        </div>
      </section>

      {/* Current Projects */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs uppercase tracking-widest text-[#1b4073] mb-2">Portfolio</p>
          <h2 className="font-serif text-3xl font-bold text-[#1b4073] mb-10">Current Projects</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {projects.map((p) => (
              <div key={p.name} className="border border-gray-200 group">
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={p.img}
                    alt={p.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-[#1b4073] text-white text-xs px-3 py-1 uppercase tracking-wide">
                      {p.status}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-serif font-bold text-[#1b4073] text-lg mb-1">{p.name}</h3>
                  <p className="text-sm text-gray-400 mb-2">{p.location}</p>
                  <p className="text-sm text-gray-600">{p.details}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8">
            <Link href="/industrial" className="inline-block border border-black text-black text-sm px-6 py-3 hover:bg-black hover:text-white transition-colors">
              See All Projects →
            </Link>
          </div>
        </div>
      </section>

      {/* About strip */}
      <section className="bg-[#1b4073] py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <p className="text-xs uppercase tracking-widest text-blue-300 mb-3">Principal</p>
          <h2 className="font-serif text-3xl font-bold text-white mb-4" style={{ color: "white" }}>Chad Hart</h2>
          <p className="text-blue-100 leading-relaxed mb-6 max-w-2xl">
            Chad Hart is a real estate developer focused on industrial flex development in Texas. Placeholder copy — Lumen will write the real bio here.
          </p>
          <Link href="/about" className="inline-block border border-white text-white text-sm px-6 py-3 hover:bg-white hover:text-[#1b4073] transition-colors">
            Learn More →
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 px-6 text-center bg-white">
        <div className="max-w-2xl mx-auto">
          <h2 className="font-serif text-3xl font-bold text-[#1b4073] mb-4">Interested in a project?</h2>
          <p className="text-gray-500 mb-8">Investors, prospective tenants, and partners — we'd like to hear from you.</p>
          <Link href="/contact" className="inline-block bg-black text-white px-8 py-4 text-sm font-medium hover:bg-[#1b4073] transition-colors">
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
