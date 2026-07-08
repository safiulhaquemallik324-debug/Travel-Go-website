"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import { destinations } from "@/data/destination";

function Page() {
  const router = useRouter();

  return (
    <main className="bg-[#020617] text-white overflow-x-hidden">
      <section className="relative min-h-[100svh] flex items-center px-6 pt-32 pb-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,#0ea5e955,transparent_35%),radial-gradient(circle_at_bottom_right,#2563eb55,transparent_35%)]"></div>

        <div className="relative max-w-7xl mx-auto grid grid-cols-1 xl:grid-cols-2 gap-14 items-center">
          <div>
            <p className="inline-flex px-4 py-2 rounded-full border border-sky-400/30 bg-sky-400/10 text-sky-300 text-sm font-semibold mb-6">
              ✈️ Explore beautiful places with us
            </p>

            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
              Discover Your Next
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-sky-300 to-blue-500">
                Dream Travel
              </span>
              Destination
            </h1>

            <p className="text-gray-300 text-lg leading-8 mt-6 max-w-xl">
              Choose from amazing cities, peaceful nature spots and modern
              travel destinations. Built with Next.js, Tailwind CSS and dynamic
              routing.
            </p>

            <div className="flex flex-wrap gap-4 mt-9">
              <a
                href="#destinations"
                className="px-7 py-4 rounded-full bg-sky-500 hover:bg-sky-400 font-bold transition shadow-lg shadow-sky-500/25"
              >
                Explore Now
              </a>

              <button className="px-7 py-4 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 font-bold transition">
                Watch Video
              </button>
            </div>

            <div className="grid grid-cols-3 gap-5 mt-12 max-w-lg">
              <div>
                <h3 className="text-3xl font-extrabold">20+</h3>
                <p className="text-gray-400 text-sm">Destinations</p>
              </div>

              <div>
                <h3 className="text-3xl font-extrabold">4.9</h3>
                <p className="text-gray-400 text-sm">User Rating</p>
              </div>

              <div>
                <h3 className="text-3xl font-extrabold">5k+</h3>
                <p className="text-gray-400 text-sm">Happy Trips</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 bg-sky-500/20 blur-3xl rounded-full"></div>

            <div className="relative rounded-[2rem] overflow-hidden border border-white/10 bg-white/10 backdrop-blur-xl shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1200&q=80"
                width={700}
                height={700}
                alt="Travel hero image"
                className="w-full h-[300px] sm:h-[380px] xl:h-[520px] object-cover"
                priority
              />

              <div className="absolute bottom-6 left-6 right-6 rounded-3xl bg-black/45 backdrop-blur-xl border border-white/10 p-5">
                <p className="text-sm text-sky-300 font-semibold">
                  Best travel experience
                </p>
                <h3 className="text-2xl font-bold mt-1">
                  Plan your trip easily
                </h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="destinations" className="relative px-6 py-24">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <p className="text-sky-400 font-bold tracking-widest uppercase">
              Popular Destination
            </p>

            <h2 className="text-4xl md:text-5xl font-extrabold mt-3">
              Choose Your Destination
            </h2>

            <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
              Click any destination card and Next.js dynamic route will open
              that city details page.
            </p>
          </div>

          <div className="relative max-w-7xl mx-auto grid grid-cols-1 xl:grid-cols-2 gap-14 items-center">
            {destinations.map((item) => (
              <div
                key={item.name}
                onClick={() => router.push(`/Destination/${item.name}`)}
                className="group cursor-pointer rounded-[2rem] overflow-hidden bg-white/5 border border-white/10 hover:border-sky-400/50 transition-all duration-300 hover:-translate-y-3 shadow-xl"
              >
                <div className="relative h-[280px] overflow-hidden">
                  <Image
                    src={item.image}
                    width={600}
                    height={450}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                  <div className="absolute top-5 right-5 px-4 py-2 rounded-full bg-black/50 backdrop-blur-xl text-sm font-bold">
                    ⭐ {item.rating}
                  </div>

                  <div className="absolute bottom-5 left-5">
                    <p className="text-sky-300 text-sm font-semibold">
                      {item.country}
                    </p>
                    <h3 className="text-3xl font-extrabold">{item.name}</h3>
                  </div>
                </div>

                <div className="p-6">
                  <p className="text-gray-300 leading-7">{item.desc}</p>

                  <div className="flex justify-between items-center mt-6">
                    <div>
                      <p className="text-gray-400 text-sm">Starting from</p>
                      <h4 className="text-2xl font-extrabold text-sky-300">
                        {item.price}
                      </h4>
                    </div>

                    <button className="px-5 py-3 rounded-full bg-sky-500 hover:bg-sky-400 font-bold transition">
                      View
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="px-6 py-24 bg-white/[0.03] border-y border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-sky-400 font-bold tracking-widest uppercase">
              Why Choose Us
            </p>

            <h2 className="text-4xl md:text-5xl font-extrabold mt-3">
              Make Your Journey Simple And Beautiful
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="rounded-3xl bg-white/5 border border-white/10 p-6">
              <h3 className="text-xl font-bold mb-2">🌍 Best Places</h3>
              <p className="text-gray-400">
                Explore selected beautiful travel destinations.
              </p>
            </div>

            <div className="rounded-3xl bg-white/5 border border-white/10 p-6">
              <h3 className="text-xl font-bold mb-2">⚡ Fast Routing</h3>
              <p className="text-gray-400">
                Dynamic page opens instantly using Next.js.
              </p>
            </div>

            <div className="rounded-3xl bg-white/5 border border-white/10 p-6">
              <h3 className="text-xl font-bold mb-2">📱 Responsive UI</h3>
              <p className="text-gray-400">
                Looks clean on mobile, tablet and desktop.
              </p>
            </div>

            <div className="rounded-3xl bg-white/5 border border-white/10 p-6">
              <h3 className="text-xl font-bold mb-2">🎨 Modern Design</h3>
              <p className="text-gray-400">
                Premium dark UI with glassmorphism style.
              </p>
            </div>
          </div>
        </div>
      </section>

      <footer id="contact" className="px-6 py-10 text-center text-gray-400">
        <p>
          © 2026 TravelGo. Built with Next.js and Tailwind CSS.
        </p>
      </footer>
    </main>
  );
}

export default Page;