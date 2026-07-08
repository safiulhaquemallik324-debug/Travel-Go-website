"use client";

import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

function Page() {
  const { city } = useParams();
  const router = useRouter();

  const destinationData = {
    Korea: {
      image:
        "https://images.unsplash.com/photo-1538485399081-7c8ed6969a7c?auto=format&fit=crop&w=1200&q=80",
      title: "Korea",
      desc: "Korea is a beautiful and clean destination with modern cities, peaceful streets, culture, food and amazing travel spots.",
      tag: "Culture • Food • Modern City",
    },
    Tokyo: {
      image:
        "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=1200&q=80",
      title: "Tokyo",
      desc: "Tokyo is a futuristic city with neon lights, advanced technology, temples, shopping streets and beautiful night views.",
      tag: "Neon • Technology • Lifestyle",
    },
    Switzerland: {
      image:
        "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?auto=format&fit=crop&w=1200&q=80",
      title: "Switzerland",
      desc: "Switzerland is famous for its mountains, lakes, peaceful villages, clean environment and dream-like natural beauty.",
      tag: "Mountains • Lakes • Peace",
    },
  };

  const data = destinationData[city];

  if (!data) {
    return (
      <div className="min-h-[100dvh] bg-black text-white flex justify-center items-center">
        Destination not found
      </div>
    );
  }

  return (
    <main className="min-h-[100dvh] bg-gradient-to-br from-black via-slate-950 to-blue-950 text-white px-6 py-16">
      <section className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center pt-20">
        <div>
          <button
            onClick={() => router.push("/")}
            className="mb-8 px-5 py-2 rounded-full bg-white/10 border border-white/10 hover:bg-white/20 transition-all"
          >
            ← Back Home
          </button>

          <p className="text-blue-400 font-semibold tracking-widest uppercase mb-4">
            {data.tag}
          </p>

          <h1 className="text-5xl md:text-7xl font-extrabold mb-6">
            {data.title}
          </h1>

          <p className="text-gray-300 text-lg leading-8 mb-8">
            {data.desc}
          </p>

          <Link href="/Contact"><button className="px-8 py-4 rounded-full bg-blue-500 hover:bg-blue-400 font-bold transition-all duration-300">
            Book Now
          </button></Link>
        </div>

        <div className="relative">
          <div className="absolute -inset-4 bg-blue-500/30 blur-3xl rounded-full"></div>

          <Image
            src={data.image}
            width={600}
            height={500}
            alt={data.title}
            className="relative rounded-3xl shadow-2xl object-cover w-full h-[420px]"
          />
        </div>
      </section>
    </main>
  );
}

export default Page;