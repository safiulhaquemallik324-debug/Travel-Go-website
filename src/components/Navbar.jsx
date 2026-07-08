import Link from "next/link";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 border-b border-white/10 bg-black/40 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link href="/" className="text-2xl text-white font-extrabold tracking-tight">
          Travel<span className="text-sky-400">Go</span>
        </Link>

        <ul className="hidden md:flex items-center gap-8 text-sm text-gray-300">
          <li>
            <Link href="/" className="hover:text-blue transition">
              Home
            </Link>
          </li>

          <li>
            <Link href="/Destination" className="hover:text-blue transition">
              Destinations
            </Link>
          </li>

          <li>
            <Link href="/About" className="hover:text-blue transition">
              About
            </Link>
          </li>

          <li>
            <Link href="/Contact" className="hover:text-blue transition">
              Contact
            </Link>
          </li>
        </ul>

        <Link
          href="/Contact"
          className="px-5 py-2 rounded-full bg-sky-500 hover:bg-sky-400 text-white font-semibold transition"
        >
          Book Trip
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;