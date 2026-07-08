"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { destinations } from "@/data/destination";

function DestinationPage() {
  const router = useRouter();

  return (
    <main className="min-h-[100dvh] bg-[#020617] text-white px-6 pt-32 pb-20">
      <section className="max-w-7xl mx-auto">
        <Link
          href="/"
          className="inline-flex mb-8 px-5 py-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition font-semibold"
        >
          ← Back Home
        </Link>

        <div className="text-center mb-14">
          <p className="text-sky-400 font-bold tracking-widest uppercase">
            Popular Destinations
          </p>

          <h1 className="text-4xl md:text-6xl font-extrabold mt-4">
            Choose Your Dream Place
          </h1>

          <p className="text-gray-400 max-w-2xl mx-auto mt-5">
            Explore beautiful travel destinations and open each city details
            page using Next.js dynamic routing.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
          {destinations.map((item) => (
            <div
              key={item.name}
              onClick={() => router.push(`/Destination/${item.name}`)}
              className="group cursor-pointer rounded-[2rem] overflow-hidden bg-white/5 border border-white/10 hover:border-sky-400/50 transition-all duration-300 hover:-translate-y-3 shadow-xl"
            >
              <div className="relative h-[300px] overflow-hidden">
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
                  <h2 className="text-3xl font-extrabold">{item.name}</h2>
                </div>
              </div>

              <div className="p-6">
                <p className="text-gray-300 leading-7">{item.desc}</p>

                <div className="flex justify-between items-center mt-6">
                  <div>
                    <p className="text-gray-400 text-sm">Starting from</p>
                    <h3 className="text-2xl font-extrabold text-sky-300">
                      {item.price}
                    </h3>
                  </div>

                  <button className="px-5 py-3 rounded-full bg-sky-500 hover:bg-sky-400 font-bold transition">
                    View
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default DestinationPage;