import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const storedUser = localStorage.getItem("user");

    if (!token) {
      navigate("/login");
      return;
    }

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const modules = [
    {
      icon: "🐾",
      title: "Pet Profiles",
      description:
        "Keep all your furry friends' important details organised in one place.",
      color: "bg-emerald-100",
      iconColor: "text-emerald-700",
      path: "/pets",
    },
    {
      icon: "📅",
      title: "Appointments",
      description:
        "Stay on top of upcoming veterinary visits and appointments.",
      color: "bg-sky-100",
      iconColor: "text-sky-700",
      path: "/appointments",
    },
    {
      icon: "🩺",
      title: "Health Records",
      description:
        "Keep medical information and health records easy to access.",
      color: "bg-teal-100",
      iconColor: "text-teal-700",
      path: "#",
    },
    {
      icon: "👨‍⚕️",
      title: "Veterinarians",
      description:
        "View veterinary information and manage your pet-care connections.",
      color: "bg-indigo-100",
      iconColor: "text-indigo-700",
      path: "#",
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f4faf7]">

      {/* Decorative background */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-emerald-200/30 blur-3xl" />

      <div className="pointer-events-none absolute -right-40 top-[45%] h-96 w-96 rounded-full bg-sky-200/30 blur-3xl" />

      <div className="pointer-events-none absolute left-[8%] top-[22%] rotate-[-20deg] text-5xl opacity-10">
        🐾
      </div>

      <div className="pointer-events-none absolute right-[7%] top-[15%] rotate-[20deg] text-6xl opacity-10">
        🐾
      </div>

      {/* Header */}
      <header className="relative z-20 border-b border-white/70 bg-white/80 backdrop-blur-xl">

        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-100 text-2xl">
              🐾
            </div>

            <div>
              <p className="text-sm font-extrabold uppercase tracking-[0.18em] text-emerald-700">
                SmartVet Hub
              </p>

              <p className="text-xs text-slate-400">
                Smart care for every little friend
              </p>
            </div>

          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="rounded-xl border border-red-200 bg-white px-5 py-2.5 text-sm font-bold text-red-500 shadow-sm transition hover:bg-red-50"
          >
            Logout
          </button>

        </div>

      </header>

      <main className="relative z-10 mx-auto max-w-7xl px-6 py-10">

        {/* Welcome */}
        <section className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-emerald-900 via-teal-800 to-sky-900 p-8 text-white shadow-2xl md:p-10">

          {/* Decorative circles */}
          <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full border-[35px] border-white/5" />

          <div className="absolute -bottom-32 -left-20 h-72 w-72 rounded-full border-[35px] border-white/5" />

          <div className="absolute right-10 top-8 text-7xl opacity-10">
            🐾
          </div>

          <div className="relative z-10 max-w-2xl">

            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur">
              ✨ Your pet-care space
            </div>

            <h1 className="mt-6 text-3xl font-extrabold leading-tight md:text-5xl">

              Hey{" "}
              <span className="text-emerald-300">
                {user?.name || "Hooman"}
              </span>
              ! 👋

            </h1>

            <p className="mt-4 max-w-xl text-base leading-7 text-slate-300 md:text-lg">
              Welcome back to your little pet-care corner.
              Everything you need to keep your furry friend's
              information organised is right here.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">

              <button
                type="button"
                onClick={() => navigate("/pets/add")}
                className="rounded-xl bg-white px-5 py-3 text-sm font-bold text-emerald-800 shadow-lg transition hover:-translate-y-0.5"
              >
                Add a Pet 🐾
              </button>

              <button
                type="button"
                onClick={() => navigate("/appointments")}
                className="rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20"
              >
                View Appointments →
              </button>

            </div>

          </div>

        </section>

        {/* Overview */}
        <section className="mt-12">

          <div className="mb-6">

            <div className="flex items-center gap-2">

              <h2 className="text-2xl font-extrabold text-slate-900">
                Your little overview
              </h2>

              <span className="text-xl">🐶</span>

            </div>

            <p className="mt-1 text-slate-500">
              A quick look at your SmartVet Hub activity.
            </p>

          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {/* Pets */}
            <div className="group rounded-3xl border border-emerald-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">

              <div className="flex items-center justify-between">

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-2xl">
                  🐾
                </div>

                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Pets
                </span>

              </div>

              <p className="mt-5 text-4xl font-extrabold text-slate-900">
                0
              </p>

              <p className="mt-1 text-sm text-slate-500">
                Registered pets
              </p>

            </div>

            {/* Appointments */}
            <div className="group rounded-3xl border border-sky-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">

              <div className="flex items-center justify-between">

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-100 text-2xl">
                  📅
                </div>

                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Visits
                </span>

              </div>

              <p className="mt-5 text-4xl font-extrabold text-slate-900">
                0
              </p>

              <p className="mt-1 text-sm text-slate-500">
                Upcoming appointments
              </p>

            </div>

            {/* Health */}
            <div className="group rounded-3xl border border-teal-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">

              <div className="flex items-center justify-between">

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-100 text-2xl">
                  🩺
                </div>

                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Health
                </span>

              </div>

              <p className="mt-5 text-4xl font-extrabold text-slate-900">
                0
              </p>

              <p className="mt-1 text-sm text-slate-500">
                Health records
              </p>

            </div>

            {/* Vets */}
            <div className="group rounded-3xl border border-indigo-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl">

              <div className="flex items-center justify-between">

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100 text-2xl">
                  👨‍⚕️
                </div>

                <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Care
                </span>

              </div>

              <p className="mt-5 text-4xl font-extrabold text-slate-900">
                0
              </p>

              <p className="mt-1 text-sm text-slate-500">
                Veterinarians
              </p>

            </div>

          </div>

        </section>

        {/* Services */}
        <section className="mt-14">

          <div className="mb-7">

            <div className="flex items-center gap-2">

              <h2 className="text-2xl font-extrabold text-slate-900">
                What do you need?
              </h2>

              <span className="text-xl">✨</span>

            </div>

            <p className="mt-1 text-slate-500">
              Everything for your pet, just a paw-click away.
            </p>

          </div>

          <div className="grid gap-6 md:grid-cols-2">

            {modules.map((module) => (
              <div
                key={module.title}
                className="group relative overflow-hidden rounded-[2rem] border border-white bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
              >

                {/* Decorative paw */}
                <div className="absolute -right-5 -top-8 text-8xl opacity-[0.035]">
                  🐾
                </div>

                <div className="relative z-10">

                  <div className="flex items-start justify-between">

                    <div
                      className={`flex h-16 w-16 items-center justify-center rounded-2xl ${module.color} text-3xl shadow-sm`}
                    >
                      {module.icon}
                    </div>

                    <span className="text-slate-300 transition group-hover:text-emerald-500">
                      ✦
                    </span>

                  </div>

                  <h3 className="mt-6 text-xl font-extrabold text-slate-900">
                    {module.title}
                  </h3>

                  <p className="mt-2 max-w-lg leading-7 text-slate-500">
                    {module.description}
                  </p>

                  {module.path !== "#" ? (
                    <button
                      type="button"
                      onClick={() => navigate(module.path)}
                      className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-700"
                    >
                      Open Module
                      <span>→</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="mt-6 rounded-xl bg-slate-100 px-5 py-3 text-sm font-bold text-slate-400"
                    >
                      Coming Soon
                    </button>
                  )}

                </div>

              </div>
            ))}

          </div>

        </section>

        {/* Getting Started */}
        <section className="relative mt-14 overflow-hidden rounded-[2.5rem] border border-emerald-100 bg-white p-10 text-center shadow-sm">

          <div className="absolute -left-10 -top-10 text-7xl opacity-5">
            🐾
          </div>

          <div className="absolute -bottom-10 -right-10 text-7xl opacity-5">
            🐾
          </div>

          <div className="relative z-10">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-4xl">
              🐶
            </div>

            <h2 className="mt-5 text-2xl font-extrabold text-slate-900">
              Your pet-care journey starts here
            </h2>

            <p className="mx-auto mt-2 max-w-xl leading-7 text-slate-500">
              Add your first pet and start keeping their important
              information safe, organised and easy to access.
            </p>

            <button
              type="button"
              onClick={() => navigate("/pets/add")}
              className="mt-6 rounded-2xl bg-emerald-700 px-7 py-3.5 font-bold text-white shadow-lg shadow-emerald-700/20 transition hover:-translate-y-0.5 hover:bg-emerald-800"
            >
              Add My First Pet 🐾
            </button>

          </div>

        </section>

        {/* Footer */}
        <div className="py-10 text-center">

          <p className="text-sm text-slate-400">
            Made with care for every furry friend
          </p>

          <p className="mt-1 text-xs text-slate-300">
            SmartVet Hub • Smart Veterinary Management & Pet Care
          </p>

        </div>

      </main>

    </div>
  );
}

export default Dashboard;