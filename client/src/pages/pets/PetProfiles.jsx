import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function PetProfiles() {
  const navigate = useNavigate();
  const [pets, setPets] = useState([]);

  useEffect(() => {
    const storedPets = JSON.parse(
      localStorage.getItem("pets") || "[]"
    );

    setPets(storedPets);
  }, []);

  const handleDelete = (id) => {
    const updatedPets = pets.filter((pet) => pet.id !== id);

    localStorage.setItem("pets", JSON.stringify(updatedPets));
    setPets(updatedPets);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f4faf7] px-6 py-10">

      {/* Decorative background */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-emerald-200/30 blur-3xl" />

      <div className="pointer-events-none absolute -right-40 top-[45%] h-96 w-96 rounded-full bg-sky-200/30 blur-3xl" />

      <div className="pointer-events-none absolute left-[8%] top-[18%] rotate-[-20deg] text-6xl opacity-10">
        🐾
      </div>

      <div className="pointer-events-none absolute right-[8%] top-[30%] rotate-[15deg] text-7xl opacity-10">
        🐾
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Header */}
        <section className="relative overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-emerald-900 via-teal-800 to-sky-900 p-8 text-white shadow-2xl md:p-10">

          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-[35px] border-white/5" />

          <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full border-[35px] border-white/5" />

          <div className="absolute right-10 top-8 text-7xl opacity-10">
            🐾
          </div>

          <div className="relative z-10 flex flex-col justify-between gap-7 md:flex-row md:items-center">

            <div>

              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur">
                🐾 Your furry friends
              </div>

              <h1 className="mt-5 text-3xl font-extrabold md:text-4xl">
                Pet Profiles
              </h1>

              <p className="mt-3 max-w-xl leading-7 text-slate-300">
                Keep all your pets' important information organised
                in one safe and easy-to-access place.
              </p>

            </div>

            <Link
              to="/pets/add"
              className="inline-flex w-fit items-center gap-2 rounded-2xl bg-white px-6 py-3.5 font-bold text-emerald-800 shadow-xl transition hover:-translate-y-0.5 hover:bg-emerald-50"
            >
              <span>🐾</span>
              Add New Pet
            </Link>

          </div>

        </section>

        {/* Small stats */}
        <section className="mt-8 grid gap-5 sm:grid-cols-3">

          <div className="rounded-3xl border border-emerald-100 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-2xl">
                🐾
              </div>

              <div>
                <p className="text-2xl font-extrabold text-slate-900">
                  {pets.length}
                </p>

                <p className="text-sm text-slate-500">
                  Total pets
                </p>
              </div>

            </div>
          </div>

          <div className="rounded-3xl border border-sky-100 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-100 text-2xl">
                🐶
              </div>

              <div>
                <p className="text-2xl font-extrabold text-slate-900">
                  {pets.filter((pet) => pet.species === "Dog").length}
                </p>

                <p className="text-sm text-slate-500">
                  Dogs
                </p>
              </div>

            </div>
          </div>

          <div className="rounded-3xl border border-pink-100 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-3">

              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-pink-100 text-2xl">
                🐱
              </div>

              <div>
                <p className="text-2xl font-extrabold text-slate-900">
                  {pets.filter((pet) => pet.species === "Cat").length}
                </p>

                <p className="text-sm text-slate-500">
                  Cats
                </p>
              </div>

            </div>
          </div>

        </section>

        {/* Pet List */}
        {pets.length === 0 ? (

          <section className="relative mt-8 overflow-hidden rounded-[2.5rem] border border-emerald-100 bg-white p-10 text-center shadow-sm md:p-16">

            <div className="absolute -left-10 -top-10 text-8xl opacity-5">
              🐾
            </div>

            <div className="absolute -bottom-10 -right-10 text-8xl opacity-5">
              🐾
            </div>

            <div className="relative z-10">

              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-emerald-100 text-5xl">
                🐶
              </div>

              <h2 className="mt-6 text-2xl font-extrabold text-slate-900">
                No furry friends yet
              </h2>

              <p className="mx-auto mt-3 max-w-md leading-7 text-slate-500">
                Your pet family is waiting! Add your first pet
                to start keeping their information organised.
              </p>

              <Link
                to="/pets/add"
                className="mt-7 inline-flex items-center gap-2 rounded-2xl bg-emerald-700 px-7 py-3.5 font-bold text-white shadow-lg shadow-emerald-700/20 transition hover:-translate-y-0.5 hover:bg-emerald-800"
              >
                Add My First Pet 🐾
              </Link>

            </div>

          </section>

        ) : (

          <section className="mt-8">

            <div className="mb-6 flex items-center justify-between">

              <div>
                <h2 className="text-2xl font-extrabold text-slate-900">
                  Your Pets 🐾
                </h2>

                <p className="mt-1 text-slate-500">
                  Manage your furry friends' profiles.
                </p>
              </div>

            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

              {pets.map((pet) => (

                <div
                  key={pet.id}
                  className="group relative overflow-hidden rounded-[2rem] border border-white bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
                >

                  {/* Card header */}
                  <div className="relative overflow-hidden bg-gradient-to-br from-emerald-800 to-teal-700 px-6 py-7 text-white">

                    <div className="absolute -right-5 -top-8 text-8xl opacity-10">
                      🐾
                    </div>

                    <div className="relative z-10 flex items-center gap-4">

                      <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 text-4xl backdrop-blur">
                        {pet.species === "Cat" ? "🐈" : "🐕"}
                      </div>

                      <div>

                        <h2 className="text-2xl font-extrabold">
                          {pet.name}
                        </h2>

                        <p className="mt-1 text-sm text-emerald-100">
                          {pet.species || "Pet"}
                          {pet.breed ? ` • ${pet.breed}` : ""}
                        </p>

                      </div>

                    </div>

                  </div>

                  {/* Details */}
                  <div className="p-6">

                    <div className="space-y-4">

                      <div className="flex items-center justify-between border-b border-slate-100 pb-3">

                        <span className="text-sm text-slate-400">
                          🎂 Age
                        </span>

                        <span className="font-bold text-slate-800">
                          {pet.age
                            ? `${pet.age} years`
                            : "Not provided"}
                        </span>

                      </div>

                      <div className="flex items-center justify-between border-b border-slate-100 pb-3">

                        <span className="text-sm text-slate-400">
                          💕 Gender
                        </span>

                        <span className="font-bold text-slate-800">
                          {pet.gender || "Not provided"}
                        </span>

                      </div>

                      <div className="flex items-center justify-between">

                        <span className="text-sm text-slate-400">
                          🎨 Color
                        </span>

                        <span className="font-bold text-slate-800">
                          {pet.color || "Not provided"}
                        </span>

                      </div>

                    </div>

                    {/* Actions */}
                    <div className="mt-6 flex gap-3">

                      <button
                        type="button"
                        onClick={() =>
                          navigate(`/pets/edit/${pet.id}`)
                        }
                        className="flex-1 rounded-xl bg-sky-50 px-4 py-3 font-bold text-sky-700 transition hover:bg-sky-100"
                      >
                        ✏️ Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(pet.id)}
                        className="flex-1 rounded-xl bg-red-50 px-4 py-3 font-bold text-red-500 transition hover:bg-red-100"
                      >
                        🗑️ Delete
                      </button>

                    </div>

                  </div>

                </div>

              ))}

            </div>

          </section>

        )}

        {/* Bottom tip */}
        <section className="mt-10 rounded-[2rem] border border-emerald-100 bg-white p-7 shadow-sm">

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">

            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-3xl">
              💚
            </div>

            <div>

              <h3 className="font-extrabold text-slate-900">
                Keep their details up to date
              </h3>

              <p className="mt-1 text-sm leading-6 text-slate-500">
                Accurate pet information makes veterinary care
                easier and more organised.
              </p>

            </div>

          </div>

        </section>

      </div>
    </div>
  );
}

export default PetProfiles;