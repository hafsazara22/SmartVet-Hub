import { useNavigate } from "react-router-dom";

function AddAppointment() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-3xl">

        {/* Header */}
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-600">
            SmartVet Hub
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Add Appointment
          </h1>

          <p className="mt-2 text-slate-500">
            Schedule a new veterinary appointment.
          </p>
        </div>

        {/* Form */}
        <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">

          <div className="grid gap-6 md:grid-cols-2">

            {/* Pet Name */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Pet Name
              </label>

              <input
                type="text"
                placeholder="Enter pet name"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            {/* Veterinarian */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Veterinarian
              </label>

              <input
                type="text"
                placeholder="Enter veterinarian name"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            {/* Date */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Appointment Date
              </label>

              <input
                type="date"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            {/* Time */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Appointment Time
              </label>

              <input
                type="time"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            {/* Reason */}
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Reason for Visit
              </label>

              <textarea
                rows="4"
                placeholder="Enter reason for the appointment"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

          </div>

          {/* Buttons */}
          <div className="mt-8 flex gap-4">

            <button
              type="button"
              onClick={() => navigate("/appointments")}
              className="rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="button"
              onClick={() => navigate("/appointments")}
              className="rounded-xl bg-emerald-700 px-6 py-3 font-semibold text-white transition hover:bg-emerald-800"
            >
              Save Appointment
            </button>

          </div>

        </div>

      </div>
    </div>
  );
}

export default AddAppointment;