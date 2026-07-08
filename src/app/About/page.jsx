import Link from "next/link";

function AboutPage() {
  return (
    <main className="min-h-[100dvh] bg-[#020617] text-white px-6 pt-32 pb-20">
      <section className="max-w-6xl mx-auto">
        <Link
          href="/"
          className="inline-flex mb-8 px-5 py-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition font-semibold"
        >
          ← Back Home
        </Link>

        <p className="text-sky-400 font-bold tracking-widest uppercase">
          About Us
        </p>

        <h1 className="text-4xl md:text-6xl font-extrabold mt-4">
          We Make Travel Simple And Beautiful
        </h1>

        <p className="text-gray-300 text-lg leading-8 mt-6 max-w-3xl">
          TravelGo is a simple Next.js travel website where users can explore
          beautiful destinations, view details, and plan their next trip with a
          clean modern interface.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-10">
          <div className="rounded-3xl bg-white/5 border border-white/10 p-7 hover:-translate-y-2 hover:border-sky-400/40 transition-all duration-300">
            <h2 className="text-2xl font-bold mb-3">🌍 Best Places</h2>
            <p className="text-gray-400">
              Explore selected popular travel destinations.
            </p>
          </div>

          <div className="rounded-3xl bg-white/5 border border-white/10 p-7 hover:-translate-y-2 hover:border-sky-400/40 transition-all duration-300">
            <h2 className="text-2xl font-bold mb-3">⚡ Fast Experience</h2>
            <p className="text-gray-400">
              Built with Next.js dynamic routing and optimized images.
            </p>
          </div>

          <div className="rounded-3xl bg-white/5 border border-white/10 p-7 hover:-translate-y-2 hover:border-sky-400/40 transition-all duration-300">
            <h2 className="text-2xl font-bold mb-3">🎨 Premium UI</h2>
            <p className="text-gray-400">
              Modern dark design with responsive layout.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default AboutPage;