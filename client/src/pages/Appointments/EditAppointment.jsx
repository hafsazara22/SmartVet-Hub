import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function EditAppointment() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [pets, setPets] = useState([]);
  const [veterinarians, setVeterinarians] = useState([]);

  const [formData, setFormData] = useState({
    pet: "",
    veterinarian: "",
    appointmentDate: "",
    appointmentTime: "",
    reason: "",
    status: "Scheduled",
    notes: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadAppointment = async () => {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          navigate("/login");
          return;
        }

        const response = await axios.get(
          "http://localhost:5000/api/appointments",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const appointment = response.data.appointments.find(
          (item) => item._id === id
        );

        if (!appointment) {
          setError("Appointment not found.");
          return;
        }

        setFormData({
          pet: appointment.pet?._id || appointment.pet || "",
          veterinarian:
            appointment.veterinarian?._id ||
            appointment.veterinarian ||
            "",
          appointmentDate: appointment.appointmentDate
            ? appointment.appointmentDate.split("T")[0]
            : "",
          appointmentTime: appointment.appointmentTime || "",
          reason: appointment.reason || "",
          status: appointment.status || "Scheduled",
          notes: appointment.notes || "",
        });

        const petsResponse = await axios.get(
          "http://localhost:5000/api/pets",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setPets(petsResponse.data.pets || []);

        try {
          const veterinariansResponse = await axios.get(
            "http://localhost:5000/api/veterinarians",
            {
              headers: {
                Authorization: `Bearer ${token}`,
              },
            }
          );

          setVeterinarians(
            veterinariansResponse.data.veterinarians || []
          );
        } catch (veterinarianError) {
          console.log(
            "Veterinarian API not available yet."
          );
        }
      } catch (err) {
        console.error("Failed to load appointment:", err);

        setError(
          err.response?.data?.message ||
            "Failed to load appointment."
        );
      } finally {
        setLoading(false);
      }
    };

    loadAppointment();
  }, [id, navigate]);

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
      setSaving(true);

      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:5000/api/appointments/${id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      navigate("/appointments");
    } catch (err) {
      console.error("Failed to update appointment:", err);

      setError(
        err.response?.data?.message ||
          "Failed to update appointment."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="text-5xl">📅</div>

          <p className="mt-4 font-semibold text-slate-600">
            Loading appointment...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-3xl">

        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-600">
            SmartVet Hub
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Edit Appointment
          </h1>

          <p className="mt-2 text-slate-500">
            Update your veterinary appointment details.
          </p>
        </div>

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
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-emerald-500"
              >
                <option value="">Select your pet</option>

                {pets.map((pet) => (
                  <option key={pet._id} value={pet._id}>
                    {pet.name}
                    {pet.species
                      ? ` (${pet.species})`
                      : ""}
                  </option>
                ))}
              </select>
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
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-emerald-500"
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
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500"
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
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500"
              />
            </div>

            {/* Status */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Status
              </label>

              <select
                name="status"
                value={formData.status}
                onChange={handleChange}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-emerald-500"
              >
                <option value="Scheduled">
                  Scheduled
                </option>

                <option value="Completed">
                  Completed
                </option>

                <option value="Cancelled">
                  Cancelled
                </option>
              </select>
            </div>

            {/* Reason */}
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Reason for Visit *
              </label>

              <input
                type="text"
                name="reason"
                value={formData.reason}
                onChange={handleChange}
                placeholder="Reason for appointment"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500"
              />
            </div>

            {/* Notes */}
            <div className="md:col-span-2">
              <label className="mb-2 block text-sm font-semibold text-slate-700">
                Notes
              </label>

              <textarea
                name="notes"
                rows="4"
                value={formData.notes}
                onChange={handleChange}
                placeholder="Additional notes"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500"
              />
            </div>

          </div>

          <div className="mt-8 flex gap-4">

            <button
              type="button"
              onClick={() => navigate("/appointments")}
              className="rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-emerald-700 px-6 py-3 font-semibold text-white hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}

export default EditAppointment;