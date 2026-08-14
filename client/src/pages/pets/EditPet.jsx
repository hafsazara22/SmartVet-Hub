import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function EditPet() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [pet, setPet] = useState({
    name: "",
    species: "",
    breed: "",
    age: "",
    gender: "",
    color: "",
  });

  useEffect(() => {
    const pets = JSON.parse(localStorage.getItem("pets") || "[]");

    const selectedPet = pets.find(
      (item) => String(item.id) === String(id)
    );

    if (selectedPet) {
      setPet(selectedPet);
    } else {
      navigate("/pets");
    }
  }, [id, navigate]);

  const handleChange = (e) => {
    setPet({
      ...pet,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const pets = JSON.parse(localStorage.getItem("pets") || "[]");

    const updatedPets = pets.map((item) =>
      String(item.id) === String(id)
        ? pet
        : item
    );

    localStorage.setItem("pets", JSON.stringify(updatedPets));

    navigate("/pets");
  };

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
                placeholder="Enter breed"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Age
              </label>

              <input
                type="number"
                name="age"
                value={pet.age}
                onChange={handleChange}
                min="0"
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
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              >
                <option value="">Select gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>

            <div>
              <label className="mb-2 block font-semibold text-slate-700">
                Color
              </label>

              <input
                type="text"
                name="color"
                value={pet.color}
                onChange={handleChange}
                placeholder="Enter color"
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-100"
              />
            </div>

          </div>

          <div className="mt-8 flex gap-4">

            <button
              type="submit"
              className="rounded-xl bg-emerald-700 px-6 py-3 font-bold text-white hover:bg-emerald-800"
            >
              Update Profile
            </button>

            <button
              type="button"
              onClick={() => navigate("/pets")}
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