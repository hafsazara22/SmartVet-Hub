import { useNavigate } from "react-router-dom";

function ManageVeterinarians() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-6xl">

        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-600">
            SmartVet Hub
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Manage Veterinarians
          </h1>

          <p className="mt-2 text-slate-500">
            View and manage veterinarian information.
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white shadow-sm overflow-hidden">

          <div className="border-b border-slate-200 px-6 py-5">
            <h2 className="text-lg font-bold text-slate-900">
              Veterinarian List
            </h2>
          </div>

          <div className="py-16 text-center">
            <div className="text-5xl">👨‍⚕️</div>

            <h3 className="mt-5 text-xl font-bold text-slate-900">
              No Veterinarians Available
            </h3>

            <p className="mx-auto mt-2 max-w-md text-slate-500">
              Veterinarian information will appear here once the
              backend and database are connected.
            </p>

            <button
              type="button"
              onClick={() => navigate("/admin")}
              className="mt-6 rounded-xl bg-emerald-700 px-6 py-3 font-semibold text-white hover:bg-emerald-800"
            >
              Back to Admin Dashboard
            </button>
          </div>

        </div>

      </div>
    </div>
  );
}

export default ManageVeterinarians;