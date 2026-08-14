import { useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-10">
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-600">
            SmartVet Hub
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Admin Dashboard
          </h1>

          <p className="mt-2 text-slate-500">
            Manage users, veterinarians, and system information.
          </p>
        </div>

        {/* Overview */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-500">
              Total Users
            </p>

            <p className="mt-3 text-3xl font-bold text-slate-900">
              0
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-500">
              Veterinarians
            </p>

            <p className="mt-3 text-3xl font-bold text-slate-900">
              0
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-500">
              Appointments
            </p>

            <p className="mt-3 text-3xl font-bold text-slate-900">
              0
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-medium text-slate-500">
              Health Records
            </p>

            <p className="mt-3 text-3xl font-bold text-slate-900">
              0
            </p>
          </div>

        </div>

        {/* Management */}
        <section className="mt-10">

          <h2 className="text-2xl font-bold text-slate-900">
            Management
          </h2>

          <p className="mt-1 text-slate-500">
            Access administrative management features.
          </p>

          <div className="mt-6 grid gap-6 md:grid-cols-2">

            {/* Users */}
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-3xl">
                👥
              </div>

              <h3 className="mt-5 text-xl font-bold text-slate-900">
                Manage Users
              </h3>

              <p className="mt-2 leading-7 text-slate-600">
                View and manage registered pet owners and system users.
              </p>

              <button
                type="button"
                onClick={() => navigate("/admin/users")}
                className="mt-5 font-semibold text-emerald-700 hover:text-emerald-800"
              >
                Open Module →
              </button>
            </div>

            {/* Veterinarians */}
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-3xl">
                👨‍⚕️
              </div>

              <h3 className="mt-5 text-xl font-bold text-slate-900">
                Manage Veterinarians
              </h3>

              <p className="mt-2 leading-7 text-slate-600">
                View and manage veterinarian information in the system.
              </p>

              <button
                type="button"
                onClick={() => navigate("/admin/veterinarians")}
                className="mt-5 font-semibold text-emerald-700 hover:text-emerald-800"
              >
                Open Module →
              </button>
            </div>

          </div>
        </section>

      </div>
    </div>
  );
}

export default AdminDashboard;