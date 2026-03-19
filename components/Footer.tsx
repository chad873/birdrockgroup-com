export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-400 py-12 mt-24">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between gap-8">
        <div>
          <p className="text-white font-semibold text-lg mb-2">Bird Rock Industrial Development</p>
          <p className="text-sm">Ground-up industrial flex development in the fastest-growing markets in Texas.</p>
        </div>
        <div className="flex flex-col gap-1 text-sm">
          <p className="text-white font-medium mb-1">Navigation</p>
          <a href="/industrial" className="hover:text-white transition-colors">Projects</a>
          <a href="/about" className="hover:text-white transition-colors">About</a>
          <a href="/contact" className="hover:text-white transition-colors">Contact</a>
        </div>
        <div className="text-sm">
          <p className="text-white font-medium mb-1">Contact</p>
          <p>info@birdrockgroup.com</p>
        </div>
      </div>
      <div className="max-w-6xl mx-auto px-6 mt-10 pt-6 border-t border-gray-800 text-xs text-gray-600">
        © {new Date().getFullYear()} Bird Rock Industrial Development. All rights reserved.
      </div>
    </footer>
  );
}
