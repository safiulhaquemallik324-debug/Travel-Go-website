"use client";

import { useParams } from "next/navigation";
import { destinations } from "@/data/destination";

function InfoPage() {
  const { city } = useParams();

  const data = destinations.find((item) => item.name === city);

  if (!data) return null;

  return (
    <section className="bg-[#020617] text-white px-6 pb-20">
      <div className="max-w-7xl mx-auto rounded-[2rem] bg-white/5 border border-white/10 p-8 mt-40">
        <p className="text-sky-400 font-bold tracking-widest uppercase mb-3">
          Travel Information
        </p>

        <h2 className="text-3xl font-extrabold mb-4">
          More About {data.name}
        </h2>

        <p className="text-gray-300 leading-8">
          {data.name} is one of the most beautiful travel destinations. This
          place is perfect for photography, relaxing, food exploring and making
          beautiful memories.
        </p>

        <div className="relative max-w-7xl mx-auto grid grid-cols-1 xl:grid-cols-2 gap-14 items-center">
          <div className="rounded-2xl bg-black/30 border border-white/10 p-5">
            <p className="text-gray-400 text-sm">Best For</p>
            <h3 className="text-xl font-bold mt-1">{data.tag}</h3>
          </div>

          <div className="rounded-2xl bg-black/30 border border-white/10 p-5">
            <p className="text-gray-400 text-sm">Trip Duration</p>
            <h3 className="text-xl font-bold mt-1">{data.days}</h3>
          </div>

          <div className="rounded-2xl bg-black/30 border border-white/10 p-5">
            <p className="text-gray-400 text-sm">Rating</p>
            <h3 className="text-xl font-bold mt-1">⭐ {data.rating}</h3>
          </div>
        </div>
      </div>
    </section>
  );
}

export default InfoPage;