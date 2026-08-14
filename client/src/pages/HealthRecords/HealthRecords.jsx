import { useNavigate } from "react-router-dom";

function HealthRecords() {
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
              Health Records
            </h1>

            <p className="mt-2 text-slate-500">
              Manage your pets' medical and health records.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/health-records/add")}
            className="rounded-xl bg-emerald-700 px-5 py-3 font-semibold text-white hover:bg-emerald-800"
          >
            + Add Health Record
          </button>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="py-16 text-center">

            <div className="text-5xl">🩺</div>

            <h2 className="mt-5 text-2xl font-bold text-slate-900">
              No Health Records Yet
            </h2>

            <p className="mx-auto mt-2 max-w-md text-slate-500">
              Add a health record to start organizing your pet's medical
              information.
            </p>

            <button
              type="button"
              onClick={() => navigate("/health-records/add")}
              className="mt-6 rounded-xl bg-emerald-700 px-6 py-3 font-semibold text-white hover:bg-emerald-800"
            >
              Add First Health Record
            </button>

          </div>
        </div>

      </div>
    </div>
  );
}

export default HealthRecords;