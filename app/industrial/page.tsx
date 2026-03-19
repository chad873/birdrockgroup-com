import Image from "next/image";

const currentProjects = [
  {
    name: "Magnolia Business Park",
    location: "The Woodlands, TX",
    details: "31,150 SF · 3 Buildings · 16 Units",
    type: "Ground-up industrial flex",
    status: "Under Construction — Q2 2026 delivery",
    desc: "Placeholder project description. Lumen will write the actual copy here.",
    img: "https://images.unsplash.com/photo-1565008447742-97f6f38c985c?w=800&q=80",
  },
  {
    name: "Houston Existing Warehouses",
    location: "North Houston, TX",
    details: "68,536 SF · 4 Buildings · 5 Acres",
    type: "Value-add acquisition",
    status: "Lease-up phase · Target stabilization 2028",
    desc: "Placeholder project description. Lumen will write the actual copy here.",
    img: "https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&q=80",
  },
  {
    name: "Woodlands Business Park",
    location: "The Woodlands, TX",
    details: "35,000 SF · 4 Buildings · 18 Units",
    type: "Ground-up industrial flex",
    status: "Construction start Q2 2027",
    desc: "Placeholder project description. Lumen will write the actual copy here.",
    img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=800&q=80",
  },
];

const completedProjects = [
  {
    name: "Del Mar Parking Garage Solar Canopy",
    location: "Del Mar, CA",
    details: "Solar canopy structure",
    type: "Industrial — Structural Steel",
    desc: "Structural steel services for the design and installation of a solar canopy structure on top of an existing parking garage.",
    img: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=800&q=80",
  },
  {
    name: "Mission Valley Parking Garage Solar Canopy",
    location: "Mission Valley, CA",
    details: "Solar canopy structure",
    type: "Industrial — Structural Steel",
    desc: "Structural steel services for the design and installation of a solar canopy structure on top of an existing parking structure.",
    img: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&q=80",
  },
  {
    name: "Calexico Border Wall Construction",
    location: "Calexico, CA",
    details: "2.5 miles of wall construction",
    type: "Industrial — Crane & Rigging",
    desc: "Crane and rigging services awarded for 2.5 miles of border wall construction along the U.S.-Mexico border.",
    img: "https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?w=800&q=80",
  },
];

export default function IndustrialPage() {
  return (
    <div className="bg-white">

      {/* Header */}
      <div className="bg-black text-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs uppercase tracking-widest text-gray-400 mb-3">Industrial Portfolio</p>
          <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4" style={{ color: "white" }}>Texas Industrial Projects</h1>
          <p className="text-gray-300 max-w-2xl text-lg leading-relaxed">
            Bird Rock Industrial Development focuses on ground-up industrial flex construction and strategic value-add acquisitions in Houston and Corpus Christi — two of the fastest-growing industrial markets in Texas.
          </p>
        </div>
      </div>

      {/* Current Projects */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="font-serif text-3xl font-bold text-[#1b4073] mb-10 pb-4 border-b border-gray-200">Current Projects</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {currentProjects.map((p) => (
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
                    {p.status.split("·")[0].trim()}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-serif font-bold text-[#1b4073] text-lg mb-1">{p.name}</h3>
                <p className="text-sm text-gray-400 mb-3">{p.location}</p>
                <p className="text-sm text-gray-600 mb-1">{p.details}</p>
                <p className="text-sm text-gray-500 mb-4">{p.type}</p>
                <p className="text-sm text-gray-600 leading-relaxed italic">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Completed Projects */}
      <section className="bg-[#f7f6f3] py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="font-serif text-3xl font-bold text-[#1b4073] mb-10 pb-4 border-b border-gray-300">Completed Projects</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {completedProjects.map((p) => (
              <div key={p.name} className="bg-white border border-gray-200 group">
                <div className="relative h-52 overflow-hidden">
                  <Image
                    src={p.img}
                    alt={p.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                  />
                  <div className="absolute top-3 left-3">
                    <span className="bg-black text-white text-xs px-3 py-1 uppercase tracking-wide">
                      Completed
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-xs text-gray-400 uppercase tracking-wide mb-2">{p.type}</p>
                  <h3 className="font-serif font-bold text-[#1b4073] text-lg mb-1">{p.name}</h3>
                  <p className="text-sm text-gray-400 mb-3">{p.location}</p>
                  <p className="text-sm text-gray-500 mb-3">{p.details}</p>
                  <p className="text-sm text-gray-600 leading-relaxed">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
