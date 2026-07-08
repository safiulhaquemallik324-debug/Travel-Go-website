import Link from "next/link";

function ContactPage() {
  return (
    <main className="min-h-[100dvh] bg-[#020617] text-white px-6 pt-32 pb-20">
      <section className="max-w-5xl mx-auto">
        <Link
          href="/"
          className="inline-flex mb-8 px-5 py-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition font-semibold"
        >
          ← Back Home
        </Link>

        <div className="text-center">
          <p className="text-sky-400 font-bold tracking-widest uppercase">
            Contact Us
          </p>

          <h1 className="text-4xl md:text-6xl font-extrabold mt-4">
            Plan Your Next Trip
          </h1>

          <p className="text-gray-400 mt-5">
            Send us your travel query and we will help you choose the best
            destination.
          </p>
        </div>

        <div className="mt-14 rounded-[2rem] bg-white/5 border border-white/10 p-8">
          <form className="grid grid-cols-1 gap-5">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full rounded-2xl bg-black/40 border border-white/10 px-5 py-4 outline-none focus:border-sky-400"
            />

            <input
              type="email"
              placeholder="Your Email"
              className="w-full rounded-2xl bg-black/40 border border-white/10 px-5 py-4 outline-none focus:border-sky-400"
            />

            <textarea
              placeholder="Your Message"
              rows="6"
              className="w-full rounded-2xl bg-black/40 border border-white/10 px-5 py-4 outline-none focus:border-sky-400 resize-none"
            ></textarea>

            <button
              type="button"
              className="px-8 py-4 rounded-full bg-sky-500 hover:bg-sky-400 font-bold transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}

export default ContactPage;