import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  const [stats, setStats] = useState({
    pets: 0,
    appointments: 0,
    healthRecords: 0,
    veterinarians: 0,
  });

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

    const fetchDashboardStats = async () => {
      try {
        const response = await fetch(
          "http://localhost:5000/api/dashboard",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const data = await response.json();

        if (response.ok) {
          setStats({
            pets: data.pets ?? 0,
            appointments: data.appointments ?? 0,
            healthRecords: data.healthRecords ?? 0,
            veterinarians: data.veterinarians ?? 0,
          });
        }
      } catch (error) {
        console.error("Dashboard error:", error);
      }
    };

    fetchDashboardStats();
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
        "Manage your pets' personal details, information and profiles in one place.",
      color: "bg-emerald-100",
      iconText: "text-emerald-700",
      path: "/pets",
    },
    {
      icon: "📅",
      title: "Appointments",
      description:
        "Keep track of upcoming veterinary visits and manage your appointments easily.",
      color: "bg-sky-100",
      iconText: "text-sky-700",
      path: "/appointments",
    },
    {
      icon: "🩺",
      title: "Health Records",
      description:
        "Keep important medical information and health records organised and accessible.",
      color: "bg-teal-100",
      iconText: "text-teal-700",
      path: "#",
    },
    {
      icon: "👨‍⚕️",
      title: "Veterinarians",
      description:
        "View veterinary information and manage your pet-care connections.",
      color: "bg-indigo-100",
      iconText: "text-indigo-700",
      path: "#",
    },
  ];

  const statCards = [
    {
      title: "Pets",
      value: stats.pets,
      subtitle: "Registered pets",
      icon: "🐾",
      color: "bg-emerald-100",
      border: "border-emerald-100",
    },
    {
      title: "Visits",
      value: stats.appointments,
      subtitle: "Upcoming appointments",
      icon: "📅",
      color: "bg-sky-100",
      border: "border-sky-100",
    },
    {
      title: "Health",
      value: stats.healthRecords,
      subtitle: "Health records",
      icon: "🩺",
      color: "bg-teal-100",
      border: "border-teal-100",
    },
    {
      title: "Care",
      value: stats.veterinarians,
      subtitle: "Veterinarians",
      icon: "👨‍⚕️",
      color: "bg-indigo-100",
      border: "border-indigo-100",
    },
  ];

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#f5fbf8] via-white to-[#eef7ff] text-slate-900">

      {/* ================= BACKGROUND ================= */}

      <div className="pointer-events-none absolute -left-52 top-24 h-[500px] w-[500px] rounded-full bg-emerald-200/25 blur-3xl" />

      <div className="pointer-events-none absolute -right-52 top-[35%] h-[500px] w-[500px] rounded-full bg-sky-200/25 blur-3xl" />

      <div className="pointer-events-none absolute left-[45%] top-[65%] h-72 w-72 rounded-full bg-teal-100/20 blur-3xl" />

      <div className="pointer-events-none absolute left-[7%] top-[24%] rotate-[-18deg] text-6xl opacity-[0.07]">
        🐾
      </div>

      <div className="pointer-events-none absolute right-[6%] top-[18%] rotate-[18deg] text-7xl opacity-[0.07]">
        🐾
      </div>

      <div className="pointer-events-none absolute right-[12%] bottom-[22%] text-6xl opacity-[0.05]">
        🐶
      </div>

      {/* ================= HEADER ================= */}

      <header className="sticky top-0 z-30 border-b border-white/70 bg-white/75 backdrop-blur-xl">

        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

          <div className="flex items-center gap-3">

            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-100 to-teal-100 text-2xl shadow-sm ring-1 ring-emerald-100">
              🐾
            </div>

            <div>
              <p className="text-sm font-black uppercase tracking-[0.18em] text-emerald-700">
                SmartVet Hub
              </p>

              <p className="text-xs font-medium text-slate-400">
                Smart veterinary care
              </p>
            </div>

          </div>

          <button
            type="button"
            onClick={handleLogout}
            className="rounded-xl border border-red-100 bg-white px-5 py-2.5 text-sm font-bold text-red-500 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-red-200 hover:bg-red-50 hover:shadow-md"
          >
            Logout
          </button>

        </div>

      </header>

      {/* ================= MAIN ================= */}

      <main className="relative z-10 mx-auto max-w-7xl px-6 py-10">

        {/* ================= HERO ================= */}

        <section className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-emerald-950 via-teal-900 to-sky-950 p-8 text-white shadow-[0_25px_70px_-20px_rgba(0,80,70,0.45)] md:p-12">

          <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-emerald-400/10 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-24 -left-20 h-80 w-80 rounded-full bg-sky-400/10 blur-3xl" />

          <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full border-[38px] border-white/[0.035]" />

          <div className="pointer-events-none absolute -bottom-40 -left-24 h-80 w-80 rounded-full border-[38px] border-white/[0.035]" />

          <div className="pointer-events-none absolute right-10 top-8 text-8xl opacity-[0.08]">
            🐾
          </div>

          <div className="pointer-events-none absolute bottom-5 right-32 text-4xl opacity-[0.05]">
            🐶
          </div>

          <div className="relative z-10 max-w-3xl">

            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm font-semibold text-emerald-100 shadow-sm backdrop-blur-md">
              <span>✨</span>
              <span>Your personal pet-care space</span>
            </div>

            <h1 className="mt-7 text-4xl font-black leading-tight tracking-tight md:text-6xl">
              Welcome back,

              <span className="block text-emerald-300">
                {user?.name || "Hooman"} 👋
              </span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 md:text-lg">
              Everything you need to manage your pets, appointments and
              veterinary care — organised beautifully in one place.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">

              <button
                type="button"
                onClick={() => navigate("/pets/add")}
                className="rounded-xl bg-white px-6 py-3.5 text-sm font-extrabold text-emerald-900 shadow-lg transition duration-200 hover:-translate-y-1 hover:shadow-xl"
              >
                Add a Pet 🐾
              </button>

              <button
                type="button"
                onClick={() => navigate("/appointments")}
                className="rounded-xl border border-white/15 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur-md transition duration-200 hover:-translate-y-1 hover:bg-white/15"
              >
                View Appointments
                <span className="ml-2">→</span>
              </button>

            </div>

          </div>

        </section>

        {/* ================= OVERVIEW ================= */}

        <section className="mt-14">

          <div className="mb-7">

            <div className="flex items-center gap-2">

              <h2 className="text-2xl font-black tracking-tight text-slate-900 md:text-3xl">
                Your overview
              </h2>

              <span className="text-xl">
                🐶
              </span>

            </div>

            <p className="mt-1.5 text-sm text-slate-500 md:text-base">
              A quick look at your SmartVet Hub activity.
            </p>

          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

            {statCards.map((card, index) => (

              <div
                key={card.title}
                onClick={() => {
                  if (index === 0) navigate("/pets");
                  if (index === 1) navigate("/appointments");
                }}
                className={`group rounded-[1.7rem] border ${card.border} bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:shadow-xl ${
                  index < 2 ? "cursor-pointer" : ""
                }`}
              >

                <div className="flex items-center justify-between">

                  <div
                    className={`flex h-13 w-13 items-center justify-center rounded-2xl ${card.color} text-2xl shadow-sm transition duration-300 group-hover:scale-105`}
                  >
                    {card.icon}
                  </div>

                  <span className="text-[11px] font-black uppercase tracking-[0.15em] text-slate-400">
                    {card.title}
                  </span>

                </div>

                <p className="mt-6 text-4xl font-black tracking-tight text-slate-900">
                  {card.value}
                </p>

                <p className="mt-1 text-sm text-slate-500">
                  {card.subtitle}
                </p>

              </div>

            ))}

          </div>

        </section>

        {/* ================= SERVICES ================= */}

        <section className="mt-16">

          <div className="mb-8">

            <div className="flex items-center gap-2">

              <h2 className="text-2xl font-black tracking-tight text-slate-900 md:text-3xl">
                What do you need?
              </h2>

              <span className="text-xl">
                ✨
              </span>

            </div>

            <p className="mt-1.5 text-sm text-slate-500 md:text-base">
              Everything for your pet, just a paw-click away.
            </p>

          </div>

          <div className="grid gap-6 md:grid-cols-2">

            {modules.map((module) => (

              <div
                key={module.title}
                onClick={() => {
                  if (module.path !== "#") {
                    navigate(module.path);
                  }
                }}
                className={`group relative overflow-hidden rounded-[2rem] border border-white/80 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-2xl ${
                  module.path !== "#" ? "cursor-pointer" : ""
                }`}
              >

                <div className="pointer-events-none absolute -right-5 -top-8 text-9xl opacity-[0.025] transition duration-300 group-hover:scale-110">
                  🐾
                </div>

                <div className="relative z-10">

                  <div className="flex items-start justify-between">

                    <div
                      className={`flex h-16 w-16 items-center justify-center rounded-2xl ${module.color} ${module.iconText} text-3xl shadow-sm transition duration-300 group-hover:scale-105`}
                    >
                      {module.icon}
                    </div>

                    <span className="text-lg text-slate-300 transition duration-300 group-hover:translate-x-1 group-hover:text-emerald-500">
                      ↗
                    </span>

                  </div>

                  <h3 className="mt-6 text-xl font-black text-slate-900">
                    {module.title}
                  </h3>

                  <p className="mt-2 max-w-lg text-sm leading-7 text-slate-500 md:text-base">
                    {module.description}
                  </p>

                  {module.path !== "#" ? (

                    <div className="mt-6 inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-extrabold text-white shadow-sm transition group-hover:bg-emerald-700 group-hover:shadow-md">
                      Open Module
                      <span>→</span>
                    </div>

                  ) : (

                    <div className="mt-6 inline-flex rounded-xl bg-slate-100 px-5 py-3 text-sm font-bold text-slate-400">
                      Coming Soon
                    </div>

                  )}

                </div>

              </div>

            ))}

          </div>

        </section>

        {/* ================= GETTING STARTED ================= */}

        <section className="relative mt-16 overflow-hidden rounded-[2.5rem] border border-emerald-100 bg-gradient-to-br from-white via-emerald-50/60 to-teal-50/50 p-10 text-center shadow-lg md:p-14">

          <div className="pointer-events-none absolute -left-10 -top-10 text-8xl opacity-[0.04]">
            🐾
          </div>

          <div className="pointer-events-none absolute -bottom-10 -right-10 text-8xl opacity-[0.04]">
            🐾
          </div>

          <div className="pointer-events-none absolute left-1/2 top-0 h-40 w-40 -translate-x-1/2 rounded-full bg-emerald-200/20 blur-3xl" />

          <div className="relative z-10">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-emerald-100 to-teal-100 text-4xl shadow-md ring-8 ring-white">
              🐶
            </div>

            <h2 className="mt-7 text-2xl font-black tracking-tight text-slate-900 md:text-3xl">
              Your pet-care journey starts here
            </h2>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-500 md:text-base">
              Add your first pet and start keeping their important
              information safe, organised and easy to access.
            </p>

            <button
              type="button"
              onClick={() => navigate("/pets/add")}
              className="mt-7 rounded-2xl bg-emerald-700 px-8 py-4 text-sm font-extrabold text-white shadow-lg shadow-emerald-700/20 transition duration-200 hover:-translate-y-1 hover:bg-emerald-800 hover:shadow-xl"
            >
              Add My First Pet 🐾
            </button>

          </div>

        </section>

        {/* ================= FOOTER ================= */}

        <footer className="py-12 text-center">

          <div className="mx-auto mb-4 h-px max-w-xs bg-gradient-to-r from-transparent via-emerald-200 to-transparent" />

          <p className="text-sm font-medium text-slate-400">
            Made with care for every furry friend 🐾
          </p>

          <p className="mt-1 text-xs text-slate-300">
            SmartVet Hub • Smart Veterinary Management & Pet Care
          </p>

        </footer>

      </main>

    </div>
  );
}

export default Dashboard;