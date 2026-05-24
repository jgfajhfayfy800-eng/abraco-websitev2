export default function AbracoWebsite() {
  return (
    <div className="min-h-screen bg-stone-100 text-stone-900 font-sans">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1600&auto=format&fit=crop')] bg-cover bg-center">
        <div className="absolute inset-0 bg-black/55"></div>

        <div className="relative z-10 text-center px-6 max-w-3xl">
          <h1 className="text-6xl md:text-8xl font-bold text-white tracking-tight">
            Abraço
          </h1>

          <p className="mt-6 text-xl md:text-2xl text-stone-200 leading-relaxed">
            Independent coffee culture in the heart of New York.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-black px-8 py-4 rounded-2xl text-lg font-semibold hover:scale-105 transition">
              View Menu
            </button>

            <button className="border border-white text-white px-8 py-4 rounded-2xl text-lg font-semibold hover:bg-white hover:text-black transition">
              Visit Us
            </button>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-24 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">
        <div>
          <h2 className="text-5xl font-bold mb-6">A neighborhood favorite.</h2>

          <p className="text-lg leading-8 text-stone-700">
            Abraço blends exceptional espresso, warm hospitality, and a cozy atmosphere that keeps New Yorkers coming back.
          </p>

          <p className="text-lg leading-8 text-stone-700 mt-6">
            From handcrafted coffee to fresh pastries and sandwiches, every detail is designed to create a memorable café experience.
          </p>
        </div>

        <img
          src="https://images.unsplash.com/photo-1511920170033-f8396924c348?q=80&w=1200&auto=format&fit=crop"
          alt="Coffee"
          className="rounded-3xl shadow-2xl h-[500px] w-full object-cover"
        />
      </section>

      {/* Featured Items */}
      <section className="py-24 bg-white px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-16">Featured Favorites</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Espresso',
                image:
                  'https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?q=80&w=1200&auto=format&fit=crop',
              },
              {
                title: 'Fresh Pastries',
                image:
                  'https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=1200&auto=format&fit=crop',
              },
              {
                title: 'Specialty Coffee',
                image:
                  'https://images.unsplash.com/photo-1498804103079-a6351b050096?q=80&w=1200&auto=format&fit=crop',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-stone-100 rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-72 w-full object-cover"
                />

                <div className="p-8">
                  <h3 className="text-2xl font-bold">{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-24 px-6 bg-stone-900 text-white">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-16">What Customers Say</h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              'One of the best espresso spots in NYC.',
              'Amazing atmosphere and genuinely friendly staff.',
              'A true neighborhood gem with incredible coffee.',
            ].map((review, index) => (
              <div
                key={index}
                className="bg-stone-800 rounded-3xl p-8 text-lg leading-8"
              >
                “{review}”
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Visit Section */}
      <section className="py-24 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">
        <div>
          <h2 className="text-5xl font-bold mb-6">Visit Abraço</h2>

          <p className="text-lg leading-8 text-stone-700">
            Experience one of New York’s most beloved independent coffee shops.
          </p>

          <div className="mt-8 space-y-4 text-lg text-stone-800">
            <p><strong>Location:</strong> East Village, New York</p>
            <p><strong>Hours:</strong> Daily • 7AM – 6PM</p>
            <p><strong>Specialties:</strong> Espresso, pastries, sandwiches</p>
          </div>

          <button className="mt-10 bg-black text-white px-8 py-4 rounded-2xl text-lg font-semibold hover:scale-105 transition">
            Get Directions
          </button>
        </div>

        <img
          src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1200&auto=format&fit=crop"
          alt="Cafe interior"
          className="rounded-3xl shadow-2xl h-[500px] w-full object-cover"
        />
      </section>

      {/* Footer */}
      <footer className="bg-black text-stone-400 py-10 text-center text-sm tracking-wide">
        © 2026 Abraço Coffee — Crafted for coffee lovers in NYC.
      </footer>
    </div>
  )
}
