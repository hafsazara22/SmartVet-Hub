import { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

function Login() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      const response = await axios.post(
        "http://localhost:5000/api/auth/login",
        formData
      );

      localStorage.setItem("token", response.data.token);

      localStorage.setItem(
        "user",
        JSON.stringify(response.data.user)
      );

      setMessage("Login successful!");

      navigate("/dashboard");
    } catch (error) {
      setMessage(
        error.response?.data?.message || "Login failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f4faf7] px-6">

      {/* Background blobs */}
      <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-emerald-200/50 blur-3xl" />

      <div className="absolute -bottom-40 -right-32 h-96 w-96 rounded-full bg-sky-200/50 blur-3xl" />

      {/* Floating paws */}
      <div className="absolute left-[8%] top-[20%] rotate-[-20deg] text-4xl opacity-20">
        🐾
      </div>

      <div className="absolute bottom-[18%] right-[8%] rotate-[15deg] text-5xl opacity-20">
        🐾
      </div>

      {/* Tiny sparkles */}
      <div className="absolute right-[18%] top-[15%] text-xl text-emerald-400 opacity-50">
        ✦
      </div>

      <div className="absolute bottom-[20%] left-[14%] text-lg text-sky-400 opacity-50">
        ✦
      </div>

      <div className="relative z-10 flex min-h-screen items-center justify-center py-12">

        <div className="grid w-full max-w-5xl overflow-hidden rounded-[2.5rem] border border-white/70 bg-white/90 shadow-2xl backdrop-blur md:grid-cols-2">

          {/* Left cute section */}
          <div className="relative hidden overflow-hidden bg-gradient-to-br from-emerald-800 via-teal-700 to-sky-800 p-10 text-white md:flex md:flex-col md:justify-between">

            {/* Decorative rings */}
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full border-[30px] border-white/5" />

            <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full border-[30px] border-white/5" />

            <div className="relative z-10">

              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur">
                🐾 SmartVet Hub
              </div>

              <h2 className="mt-8 text-4xl font-extrabold leading-tight">
                Welcome back,
                <span className="block text-emerald-300">
                  hooman! 👋
                </span>
              </h2>

              <p className="mt-5 max-w-sm leading-7 text-slate-200">
                Your pet's little health corner is waiting for you.
                Keep their care, records and appointments close at paw.
              </p>

            </div>

            {/* Cute pet card */}
            <div className="relative z-10">

              <div className="flex items-center gap-5 rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur">

                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-full bg-white/10 text-5xl">
                  🐶
                </div>

                <div>
                  <p className="font-bold">
                    Ready for some paw-sitive care?
                  </p>

                  <p className="mt-1 text-sm text-slate-300">
                    Let's get you back inside. ✨
                  </p>
                </div>

              </div>

            </div>

          </div>

          {/* Login */}
          <div className="p-8 sm:p-10 md:p-12">

            <div className="mb-8">

              <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-3xl shadow-sm">
                🐾
              </div>

              <p className="text-sm font-bold uppercase tracking-[0.2em] text-emerald-600">
                Good to see you
              </p>

              <h1 className="mt-2 text-3xl font-extrabold text-slate-900">
                Let's get you in ✨
              </h1>

              <p className="mt-2 text-slate-500">
                Sign in and get back to taking care of your furry friend.
              </p>

            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Email */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Email
                </label>

                <input
                  type="email"
                  name="email"
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-100 disabled:bg-slate-100"
                />
              </div>

              {/* Password */}
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Password
                </label>

                <input
                  type="password"
                  name="password"
                  placeholder="Enter your password"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  disabled={loading}
                  className="w-full rounded-2xl border border-slate-300 bg-slate-50 px-4 py-3.5 text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-100 disabled:bg-slate-100"
                />
              </div>

              {/* Cute reminder */}
              <div className="flex items-center gap-3 rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                <span className="text-xl">🐾</span>

                <span>
                  <span className="font-semibold">
                    Almost there!
                  </span>{" "}
                  Your pet-care dashboard is waiting.
                </span>
              </div>

              {/* Login button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-2xl bg-emerald-700 py-3.5 font-bold text-white shadow-lg shadow-emerald-700/20 transition hover:-translate-y-0.5 hover:bg-emerald-800 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Getting things ready..." : "Let's Go 🐾"}
              </button>

            </form>

            {/* Message */}
            {message && (
              <p className="mt-5 rounded-2xl bg-slate-100 px-4 py-3 text-center text-sm font-semibold text-slate-700">
                {message}
              </p>
            )}

            <div className="my-7 flex items-center gap-3">
              <div className="h-px flex-1 bg-slate-200" />

              <span className="text-xs uppercase tracking-wider text-slate-400">
                New hooman?
              </span>

              <div className="h-px flex-1 bg-slate-200" />
            </div>

            <p className="text-center text-sm text-slate-500">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="font-bold text-emerald-700 transition hover:text-emerald-800"
              >
                Join the pack →
              </Link>
            </p>

          </div>

        </div>

      </div>
    </div>
  );
}

export default Login;