import { useNavigate } from "react-router-dom";

function Appointments() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-6xl">

        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-emerald-600">
              SmartVet Hub
            </p>

            <h1 className="mt-2 text-3xl font-bold text-slate-900">
              Appointments
            </h1>

            <p className="mt-2 text-slate-500">
              Manage your veterinary appointments.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/appointments/add")}
            className="rounded-xl bg-emerald-700 px-5 py-3 font-semibold text-white hover:bg-emerald-800"
          >
            + Add Appointment
          </button>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="py-16 text-center">

            <div className="text-5xl">📅</div>

            <h2 className="mt-5 text-2xl font-bold text-slate-900">
              No Appointments Yet
            </h2>

            <p className="mx-auto mt-2 max-w-md text-slate-500">
              You haven't added any veterinary appointments yet.
              Add your first appointment to get started.
            </p>

            <button
              type="button"
              onClick={() => navigate("/appointments/add")}
              className="mt-6 rounded-xl bg-emerald-700 px-6 py-3 font-semibold text-white hover:bg-emerald-800"
            >
              Add Your First Appointment
            </button>

          </div>
        </div>

      </div>
    </div>
  );
}

export default Appointments;