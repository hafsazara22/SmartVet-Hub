import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

function EditPet() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [pet, setPet] = useState({
    name: "",
    species: "",
    breed: "",
    gender: "",
    dateOfBirth: "",
    weight: "",
    notes: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  // Get pet details
  useEffect(() => {
    const fetchPet = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          "http://localhost:5000/api/pets",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const foundPet = response.data.pets.find(
          (item) => item._id === id
        );

        if (!foundPet) {
          setMessage("Pet not found.");
          setLoading(false);
          return;
        }

        setPet({
          name: foundPet.name || "",
          species: foundPet.species || "",
          breed: foundPet.breed || "",
          gender: foundPet.gender || "",
          dateOfBirth: foundPet.dateOfBirth
            ? foundPet.dateOfBirth.substring(0, 10)
            : "",
          weight: foundPet.weight || "",
          notes: foundPet.notes || "",
        });

        setLoading(false);
      } catch (error) {
        setMessage(
          error.response?.data?.message ||
            "Failed to load pet."
        );
        setLoading(false);
      }
    };

    fetchPet();
  }, [id]);

  const handleChange = (e) => {
    setPet({
      ...pet,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setSaving(true);
    setMessage("");

    try {
      const token = localStorage.getItem("token");

      await axios.put(
        `http://localhost:5000/api/pets/${id}`,
        pet,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage("Pet updated successfully 🐾");

      setTimeout(() => {
        navigate("/pets");
      }, 1000);
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Failed to update pet."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-lg font-semibold text-slate-600">
          Loading pet details...
        </p>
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
            Edit Pet Profile 🐾
          </h1>

          <p className="mt-2 text-slate-500">
            Update your pet's information.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
        >
          <div className="grid gap-6 md:grid-cols-2">

            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Pet Name
              </label>

              <input
                type="text"
                name="name"
                value={pet.name}
                onChange={handleChange}
                required
                disabled={saving}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Species
              </label>

              <select
                name="species"
                value={pet.species}
                onChange={handleChange}
                required
                disabled={saving}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              >
                <option value="">Select species</option>
                <option value="Dog">Dog</option>
                <option value="Cat">Cat</option>
                <option value="Bird">Bird</option>
                <option value="Rabbit">Rabbit</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Breed
              </label>

              <input
                type="text"
                name="breed"
                value={pet.breed}
                onChange={handleChange}
                disabled={saving}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Gender
              </label>

              <select
                name="gender"
                value={pet.gender}
                onChange={handleChange}
                required
                disabled={saving}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Date of Birth
              </label>

              <input
                type="date"
                name="dateOfBirth"
                value={pet.dateOfBirth}
                onChange={handleChange}
                required
                disabled={saving}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Weight (kg)
              </label>

              <input
                type="number"
                name="weight"
                value={pet.weight}
                onChange={handleChange}
                min="0"
                step="0.1"
                disabled={saving}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            <div className="md:col-span-2">
              <label className="mb-2 block font-semibold text-slate-700">
                Notes
              </label>

              <textarea
                name="notes"
                value={pet.notes}
                onChange={handleChange}
                rows="4"
                disabled={saving}
                className="w-full resize-none rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>
          </div>

          {message && (
            <div className="mt-6 rounded-xl bg-emerald-50 px-4 py-3 text-center font-semibold text-emerald-700">
              {message}
            </div>
          )}

          <div className="mt-8 flex gap-4">
            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-emerald-700 px-6 py-3 font-bold text-white hover:bg-emerald-800 disabled:opacity-60"
            >
              {saving ? "Updating..." : "Update Pet 🐾"}
            </button>

            <button
              type="button"
              onClick={() => navigate("/pets")}
              disabled={saving}
              className="rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditPet;