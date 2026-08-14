import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-teal-900 to-blue-900 text-white">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(45,212,191,0.2),transparent_35%)]" />

        <div className="relative mx-auto grid min-h-[650px] max-w-7xl items-center gap-12 px-6 py-20 lg:grid-cols-2">

          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm backdrop-blur">
              🐾 Smart Veterinary Care
            </div>

            <h1 className="text-5xl font-bold leading-tight md:text-6xl">
              Better Care.
              <span className="block text-emerald-300">
                Smarter Management.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-200">
              SmartVet Hub brings pet profiles, veterinary care,
              appointments and health information together in one
              simple digital platform.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/register"
                className="rounded-xl bg-emerald-400 px-7 py-3 font-bold text-emerald-950 shadow-lg transition hover:bg-emerald-300"
              >
                Get Started →
              </Link>

              <Link
                to="/login"
                className="rounded-xl border border-white/30 bg-white/10 px-7 py-3 font-semibold text-white backdrop-blur transition hover:bg-white/20"
              >
                Login
              </Link>
            </div>
          </div>

          {/* Hero Visual */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative flex h-80 w-80 items-center justify-center rounded-[3rem] border border-white/20 bg-white/10 shadow-2xl backdrop-blur-md md:h-96 md:w-96">

              <div className="text-center">
                <div className="text-8xl">🐕</div>

                <p className="mt-5 text-xl font-semibold">
                  Caring for every companion
                </p>

                <p className="mt-2 text-sm text-slate-300">
                  Simple • Smart • Connected
                </p>
              </div>

              <div className="absolute -right-5 top-10 rounded-2xl bg-white p-4 text-2xl shadow-xl">
                ❤️
              </div>

              <div className="absolute -bottom-5 -left-5 rounded-2xl bg-emerald-400 p-4 text-2xl shadow-xl">
                🩺
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="text-center">
            <p className="font-semibold uppercase tracking-widest text-emerald-600">
              Everything in one place
            </p>

            <h2 className="mt-3 text-4xl font-bold text-slate-900">
              Designed for smarter pet care
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-slate-600">
              SmartVet Hub helps organize important veterinary and
              pet-care information through a clean and simple system.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">

            {/* Pet Profiles */}
            <Link
              to="/pets"
              className="group block rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-3xl transition duration-300 group-hover:scale-110">
                🐾
              </div>

              <h3 className="text-xl font-bold text-slate-900">
                Pet Profiles
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                Keep important information about pets organized
                and easily accessible.
              </p>

              <p className="mt-5 font-semibold text-emerald-700">
                Explore Pet Profiles →
              </p>
            </Link>

            {/* Appointments */}
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">

              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-3xl">
                📅
              </div>

              <h3 className="text-xl font-bold text-slate-900">
                Appointments
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                Organize veterinary appointments and keep track
                of upcoming visits.
              </p>

            </div>

            {/* Health Records */}
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl">

              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-teal-100 text-3xl">
                🩺
              </div>

              <h3 className="text-xl font-bold text-slate-900">
                Health Records
              </h3>

              <p className="mt-3 leading-7 text-slate-600">
                Maintain organized health information for better
                long-term pet care.
              </p>

            </div>

          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white px-6 py-20">
        <div className="mx-auto max-w-6xl">

          <div className="text-center">
            <h2 className="text-4xl font-bold text-slate-900">
              How SmartVet Hub Works
            </h2>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-4">

            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 font-bold text-white">
                1
              </div>

              <h3 className="mt-4 font-bold">
                Create Account
              </h3>

              <p className="mt-2 text-sm text-slate-600">
                Register securely on the platform.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 font-bold text-white">
                2
              </div>

              <h3 className="mt-4 font-bold">
                Add Your Pet
              </h3>

              <p className="mt-2 text-sm text-slate-600">
                Create and manage pet profiles.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 font-bold text-white">
                3
              </div>

              <h3 className="mt-4 font-bold">
                Manage Care
              </h3>

              <p className="mt-2 text-sm text-slate-600">
                Organize veterinary information.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 font-bold text-white">
                4
              </div>

              <h3 className="mt-4 font-bold">
                Stay Organized
              </h3>

              <p className="mt-2 text-sm text-slate-600">
                Access important information easily.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-5xl rounded-[2rem] bg-gradient-to-r from-emerald-800 to-blue-900 px-8 py-14 text-center text-white shadow-2xl">

          <h2 className="text-4xl font-bold">
            Smarter care starts here.
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-slate-200">
            Manage your pet-care journey with SmartVet Hub.
          </p>

          <Link
            to="/register"
            className="mt-8 inline-block rounded-xl bg-white px-7 py-3 font-bold text-emerald-800 transition hover:bg-emerald-50"
          >
            Get Started
          </Link>

        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 px-6 py-10 text-white">

        <div className="mx-auto max-w-7xl text-center">

          <h2 className="text-2xl font-bold">
            🐾 SmartVet Hub
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-400">
            Smart Veterinary Management and Pet Care System.
          </p>

          <div className="mt-6 flex justify-center gap-6 text-sm text-slate-400">

            <Link
              to="/"
              className="hover:text-white"
            >
              Home
            </Link>

            <Link
              to="/login"
              className="hover:text-white"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="hover:text-white"
            >
              Register
            </Link>

          </div>

          <div className="mt-7 border-t border-slate-800 pt-5 text-sm text-slate-500">
            © 2026 SmartVet Hub. All rights reserved.
          </div>

        </div>

      </footer>

    </div>
  );
}

export default Home;