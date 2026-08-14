import { useNavigate } from "react-router-dom";

function AddHealthRecord() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-3xl">

        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-600">
            SmartVet Hub
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Add Health Record
          </h1>

          <p className="mt-2 text-slate-500">
            Add medical information for your pet.
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

          <div className="grid gap-6 md:grid-cols-2">

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Pet Name
              </label>

              <input
                type="text"
                placeholder="Enter pet name"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Record Date
              </label>

              <input
                type="date"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Veterinarian
              </label>

              <input
                type="text"
                placeholder="Enter veterinarian name"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Record Type
              </label>

              <select
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              >
                <option value="">Select type</option>
                <option value="vaccination">Vaccination</option>
                <option value="checkup">Routine Checkup</option>
                <option value="treatment">Treatment</option>
                <option value="surgery">Surgery</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Diagnosis
              </label>

              <input
                type="text"
                placeholder="Enter diagnosis"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Treatment / Notes
              </label>

              <textarea
                rows="5"
                placeholder="Enter treatment details, medicines, or additional notes"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

          </div>

          <div className="mt-8 flex gap-4">

            <button
              type="button"
              onClick={() => navigate("/health-records")}
              className="rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={() => navigate("/health-records")}
              className="rounded-xl bg-emerald-700 px-6 py-3 font-semibold text-white hover:bg-emerald-800"
            >
              Save Health Record
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}

export default AddHealthRecord;