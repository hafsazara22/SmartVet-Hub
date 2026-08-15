import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Appointments() {
  const navigate = useNavigate();

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchAppointments = async () => {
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

        setAppointments(response.data.appointments || []);
      } catch (error) {
        console.error("Failed to fetch appointments:", error);

        setMessage(
          error.response?.data?.message ||
            "Failed to load appointments."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAppointments();
  }, [navigate]);

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this appointment?"
    );

    if (!confirmed) {
      return;
    }

    try {
      const token = localStorage.getItem("token");

      await axios.delete(
        `http://localhost:5000/api/appointments/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setAppointments((currentAppointments) =>
        currentAppointments.filter(
          (appointment) => appointment._id !== id
        )
      );

      setMessage("Appointment deleted successfully.");

      setTimeout(() => {
        setMessage("");
      }, 2000);
    } catch (error) {
      console.error("Delete appointment error:", error);

      setMessage(
        error.response?.data?.message ||
          "Failed to delete appointment."
      );
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="text-5xl">📅</div>

          <p className="mt-4 font-semibold text-slate-600">
            Loading appointments...
          </p>
        </div>
      </div>
    );
  }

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

        {message && (
          <div className="mb-6 rounded-xl bg-white p-4 text-center font-semibold text-emerald-700 shadow-sm">
            {message}
          </div>
        )}

        {appointments.length === 0 ? (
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
                onClick={() =>
                  navigate("/appointments/add")
                }
                className="mt-6 rounded-xl bg-emerald-700 px-6 py-3 font-semibold text-white hover:bg-emerald-800"
              >
                Add Your First Appointment
              </button>

            </div>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">

            {appointments.map((appointment) => (
              <div
                key={appointment._id}
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
              >

                <div className="flex items-start justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">
                      {appointment.pet?.name ||
                        "Pet Appointment"}
                    </h2>

                    <p className="mt-1 text-sm text-slate-500">
                      {appointment.pet?.species || "Pet"}
                    </p>
                  </div>

                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                    {appointment.status}
                  </span>
                </div>

                <div className="mt-5 space-y-3">

                  <p className="text-sm text-slate-600">
                    📅{" "}
                    <span className="font-semibold">
                      {new Date(
                        appointment.appointmentDate
                      ).toLocaleDateString()}
                    </span>
                  </p>

                  <p className="text-sm text-slate-600">
                    🕐{" "}
                    <span className="font-semibold">
                      {appointment.appointmentTime}
                    </span>
                  </p>

                  <p className="text-sm text-slate-600">
                    🩺{" "}
                    <span className="font-semibold">
                      {appointment.reason}
                    </span>
                  </p>

                  {appointment.notes && (
                    <p className="text-sm text-slate-500">
                      📝 {appointment.notes}
                    </p>
                  )}

                </div>

                <div className="mt-6 flex gap-3">

                  <button
                    type="button"
                    onClick={() =>
                      navigate(
                        `/appointments/edit/${appointment._id}`
                      )
                    }
                    className="flex-1 rounded-xl bg-sky-50 px-4 py-3 font-semibold text-sky-700 hover:bg-sky-100"
                  >
                    ✏️ Edit
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handleDelete(appointment._id)
                    }
                    className="flex-1 rounded-xl bg-red-50 px-4 py-3 font-semibold text-red-600 hover:bg-red-100"
                  >
                    🗑️ Delete
                  </button>

                </div>

              </div>
            ))}

          </div>
        )}

      </div>
    </div>
  );
}

export default Appointments;