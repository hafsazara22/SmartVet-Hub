import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AddPet() {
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

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setPet({
      ...pet,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      const token = localStorage.getItem("token");

      if (!token) {
        setMessage("Please login again.");
        setLoading(false);
        return;
      }

      await axios.post(
        "http://localhost:5000/api/pets",
        pet,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setMessage("Pet added successfully 🐾");

      setTimeout(() => {
        navigate("/pets");
      }, 1000);
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
          "Failed to add pet. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-6 py-10">
      <div className="mx-auto max-w-3xl">

        {/* Header */}
        <div className="mb-8">
          <p className="text-sm font-bold uppercase tracking-widest text-emerald-600">
            SmartVet Hub
          </p>

          <h1 className="mt-2 text-3xl font-bold text-slate-900">
            Add Pet Profile 🐾
          </h1>

          <p className="mt-2 text-slate-500">
            Add your pet's information to create a profile.
          </p>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm"
        >

          <div className="grid gap-6 md:grid-cols-2">

            {/* Name */}
            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Pet Name
              </label>

              <input
                type="text"
                name="name"
                value={pet.name}
                onChange={handleChange}
                placeholder="Enter pet name"
                required
                disabled={loading}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 disabled:bg-slate-100"
              />
            </div>

            {/* Species */}
            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Species
              </label>

              <select
                name="species"
                value={pet.species}
                onChange={handleChange}
                required
                disabled={loading}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 disabled:bg-slate-100"
              >
                <option value="">Select species</option>
                <option value="Dog">Dog</option>
                <option value="Cat">Cat</option>
                <option value="Bird">Bird</option>
                <option value="Rabbit">Rabbit</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Breed */}
            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Breed
              </label>

              <input
                type="text"
                name="breed"
                value={pet.breed}
                onChange={handleChange}
                placeholder="Enter breed"
                disabled={loading}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 disabled:bg-slate-100"
              />
            </div>

            {/* Gender */}
            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Gender
              </label>

              <select
                name="gender"
                value={pet.gender}
                onChange={handleChange}
                required
                disabled={loading}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 disabled:bg-slate-100"
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>

            {/* Date of Birth */}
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
                disabled={loading}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 disabled:bg-slate-100"
              />
            </div>

            {/* Weight */}
            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Weight (kg)
              </label>

              <input
                type="number"
                name="weight"
                value={pet.weight}
                onChange={handleChange}
                placeholder="e.g. 12.5"
                min="0"
                step="0.1"
                disabled={loading}
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 disabled:bg-slate-100"
              />
            </div>

            {/* Notes */}
            <div className="md:col-span-2">
              <label className="mb-2 block font-semibold text-slate-700">
                Notes
              </label>

              <textarea
                name="notes"
                value={pet.notes}
                onChange={handleChange}
                placeholder="Any important information about your pet..."
                rows="4"
                disabled={loading}
                className="w-full resize-none rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100 disabled:bg-slate-100"
              />
            </div>

          </div>

          {/* Message */}
          {message && (
            <div className="mt-6 rounded-xl bg-emerald-50 px-4 py-3 text-center font-semibold text-emerald-700">
              {message}
            </div>
          )}

          {/* Buttons */}
          <div className="mt-8 flex flex-wrap gap-4">

            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-emerald-700 px-6 py-3 font-bold text-white transition hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Saving..." : "Save Pet Profile 🐾"}
            </button>

            <button
              type="button"
              onClick={() => navigate("/pets")}
              disabled={loading}
              className="rounded-xl border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition hover:bg-slate-50 disabled:opacity-50"
            >
              Cancel
            </button>

          </div>

        </form>

      </div>
    </div>
  );
}

export default AddPet;