import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function AddAppointment() {
  const navigate = useNavigate();

  const [pets, setPets] = useState([]);
  const [veterinarians, setVeterinarians] = useState([]);

  const [formData, setFormData] = useState({
    pet: "",
    veterinarian: "",
    appointmentDate: "",
    appointmentTime: "",
    reason: "",
    notes: "",
  });

  const [loading, setLoading] = useState(false);
  const [pageLoading, setPageLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          navigate("/login");
          return;
        }

        const headers = {
          Authorization: `Bearer ${token}`,
        };

        const [petsResponse, veterinariansResponse] =
          await Promise.all([
            axios.get("http://localhost:5000/api/pets", {
              headers,
            }),

            axios.get("http://localhost:5000/api/veterinarians", {
              headers,
            }),
          ]);

        setPets(petsResponse.data.pets || []);
        setVeterinarians(
          veterinariansResponse.data.veterinarians || []
        );
      } catch (err) {
        console.error("Failed to load appointment data:", err);

        // Pets can still be loaded even if veterinarian API
        // isn't available yet.
        try {
          const token = localStorage.getItem("token");

          const petsResponse = await axios.get(
            "http://localhost:5000/api/pets",
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );

          setPets(petsResponse.data.pets || []);
        } catch (petError) {
          console.error("Failed to load pets:", petError);
        }

        setError(
          "Veterinarian data is not available yet. You can still continue after the veterinarian module is connected."
        );
      } finally {
        setPageLoading(false);
      }
    };

    fetchData();
  }, [navigate]);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");

    if (
      !formData.pet ||
      !formData.appointmentDate ||
      !formData.appointmentTime ||
      !formData.reason
    ) {
      setError("Please fill in all required fields.");
      return;
    }

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/api/appointments",
        {
          pet: formData.pet,
          veterinarian: formData.veterinarian || undefined,
          appointmentDate: formData.appointmentDate,
          appointmentTime: formData.appointmentTime,
          reason: formData.reason,
          notes: formData.notes,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      navigate("/appointments");
    } catch (err) {
      console.error("Failed to add appointment:", err);

      setError(
        err.response?.data?.message ||
          "Failed to add appointment. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  if (pageLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="text-5xl">📅</div>

          <p className="mt-4 font-semibold text-slate-600">
            Loading appointment form...
          </p>
        </div>
      </div>
    );
  }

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
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
        >
          {error && (
            <div className="mb-6 rounded-xl bg-red-50 p-4 text-sm font-semibold text-red-600">
              {error}
            </div>
          )}

          <div className="grid gap-6 md:grid-cols-2">

            {/* Pet */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Pet Name *
              </label>

              <select
                name="pet"
                value={formData.pet}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              >
                <option value="">Select your pet</option>

                {pets.map((pet) => (
                  <option key={pet._id} value={pet._id}>
                    {pet.name} {pet.species ? `(${pet.species})` : ""}
                  </option>
                ))}
              </select>

              {pets.length === 0 && (
                <p className="mt-2 text-xs text-slate-500">
                  No pets found. Add a pet first.
                </p>
              )}
            </div>

            {/* Veterinarian */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Veterinarian
              </label>

              <select
                name="veterinarian"
                value={formData.veterinarian}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              >
                <option value="">
                  Select veterinarian
                </option>

                {veterinarians.map((veterinarian) => (
                  <option
                    key={veterinarian._id}
                    value={veterinarian._id}
                  >
                    {veterinarian.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Date */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Appointment Date *
              </label>

              <input
                type="date"
                name="appointmentDate"
                value={formData.appointmentDate}
                onChange={handleChange}
                min={new Date().toISOString().split("T")[0]}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            {/* Time */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Appointment Time *
              </label>

              <input
                type="time"
                name="appointmentTime"
                value={formData.appointmentTime}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            {/* Reason */}
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Reason for Visit *
              </label>

              <textarea
                name="reason"
                rows="4"
                value={formData.reason}
                onChange={handleChange}
                placeholder="Enter reason for the appointment"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            {/* Notes */}
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Notes
              </label>

              <textarea
                name="notes"
                rows="3"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Any additional notes (optional)"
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
              type="submit"
              disabled={loading || pets.length === 0}
              className="rounded-xl bg-emerald-700 px-6 py-3 font-semibold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Saving..." : "Save Appointment"}
            </button>

          </div>
        </form>

      </div>
    </div>
  );
}

export default AddAppointment;