export default function Home() {
  return (
    <main className="min-h-screen bg-slate-50">

      {/* Hero */}
      <section className="bg-green-950 text-white py-24">
        <div className="max-w-6xl mx-auto px-6">

          <h1 className="text-5xl font-bold leading-tight">
            Increase Biogas Yield.
            <br />
            Reduce Feedstock Costs.
          </h1>

          <p className="mt-6 text-xl text-green-100 max-w-2xl">
            Hydrodynamic cavitation technology designed to
            improve anaerobic digestion and unlock more energy.
          </p>

          <button className="mt-8 bg-green-500 px-8 py-4 rounded-xl font-bold">
            Request Consultation
          </button>

        </div>
      </section>


      {/* Benefits */}
      <section className="py-20 max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold mb-12">
          Why CaviMax?
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white p-8 rounded-2xl shadow">
            <h3 className="text-2xl font-bold">
              Higher Gas Output
            </h3>
            <p className="mt-3">
              Unlock more energy from difficult feedstocks.
            </p>
          </div>


          <div className="bg-white p-8 rounded-2xl shadow">
            <h3 className="text-2xl font-bold">
              Better Digestion
            </h3>
            <p className="mt-3">
              Improve substrate breakdown and efficiency.
            </p>
          </div>


          <div className="bg-white p-8 rounded-2xl shadow">
            <h3 className="text-2xl font-bold">
              Industrial Scale
            </h3>
            <p className="mt-3">
              Designed for commercial AD plants.
            </p>
          </div>

        </div>

      </section>


      {/* Stats */}
      <section className="bg-green-900 text-white py-20">

        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 px-6 text-center">

          <div>
            <div className="text-5xl font-bold">
              56%
            </div>
            <p>Yield Increase</p>
          </div>

          <div>
            <div className="text-5xl font-bold">
              20%
            </div>
            <p>Average Uplift</p>
          </div>

          <div>
            <div className="text-5xl font-bold">
              24/7
            </div>
            <p>Operation</p>
          </div>

          <div>
            <div className="text-5xl font-bold">
              100%
            </div>
            <p>Inline System</p>
          </div>

        </div>

      </section>


      {/* CTA */}
      <section className="py-20 text-center">

        <h2 className="text-4xl font-bold">
          Ready to improve your plant?
        </h2>

        <button className="mt-8 bg-green-700 text-white px-8 py-4 rounded-xl">
          Contact CaviMax
        </button>

      </section>


    </main>
  );
}
