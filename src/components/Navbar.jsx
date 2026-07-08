"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const closeMenu = () => setOpen(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-[#020617]/90 backdrop-blur-md border-b border-white/10">
      <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="text-2xl font-bold text-white">
          Travel<span className="text-sky-400">Go</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <Link href="/" className="hover:text-sky-400 transition">
            Home
          </Link>
          <Link href="/Destination" className="hover:text-sky-400 transition">
            Destinations
          </Link>
          <Link href="/About" className="hover:text-sky-400 transition">
            About
          </Link>
          <Link href="/Contact" className="hover:text-sky-400 transition">
            Contact
          </Link>
        </div>

        <Link
          href="/Contact"
          className="hidden md:inline-flex px-5 py-2 rounded-full bg-sky-500 text-white font-semibold hover:bg-sky-600 transition"
        >
          Book Now
        </Link>

        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-white p-2 rounded-lg border border-white/10"
          aria-label="Toggle menu"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-[#020617] border-t border-white/10 px-6 py-5">
          <div className="flex flex-col gap-5 text-slate-300 font-medium">
            <Link href="/" onClick={closeMenu} className="hover:text-sky-400 transition">
              Home
            </Link>

            <Link href="/Destination" onClick={closeMenu} className="hover:text-sky-400 transition">
              Destinations
            </Link>

            <Link href="/About" onClick={closeMenu} className="hover:text-sky-400 transition">
              About
            </Link>

            <Link href="/Contact" onClick={closeMenu} className="hover:text-sky-400 transition">
              Contact
            </Link>

            <Link
              href="/Contact"
              onClick={closeMenu}
              className="w-full text-center px-5 py-3 rounded-full bg-sky-500 text-white font-semibold hover:bg-sky-600 transition"
            >
              Book Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}