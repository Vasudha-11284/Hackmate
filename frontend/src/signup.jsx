import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "./api/client";

function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    github: "",
    linkedin: "",
    techStackInput: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    const techStack = form.techStackInput
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    try {
      await api.post("/auth/signup", {
        name: form.name,
        email: form.email,
        password: form.password,
        github: form.github || undefined,
        linkedin: form.linkedin || undefined,
        techStack,
      });
      navigate("/");
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        "Could not create account. Try a different email.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const setField = (key) => (e) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  return (
    <div className="flex min-h-svh flex-col md:flex-row">
      <div className="relative flex flex-1 flex-col justify-center overflow-hidden bg-gradient-to-br from-fuchsia-950 via-slate-950 to-violet-950 px-8 py-14 md:px-14">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--tw-gradient-stops))] from-fuchsia-600/20 via-transparent to-transparent" />
        <div className="relative z-10 max-w-lg">
          <h1 className="font-display text-4xl font-bold tracking-tight text-white md:text-5xl">
            Join HackMate
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-300">
            Create a profile with your stack and links so teammates can find you
            before and during the next hackathon.
          </p>
          <ul className="mt-8 space-y-2 text-sm text-slate-400">
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              Match on technologies you actually use
            </li>
            <li className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-400" />
              Send and accept teammate requests in one place
            </li>
          </ul>
        </div>
      </div>

      <div className="flex flex-1 items-center justify-center bg-hack-deep px-6 py-12 md:bg-hack-panel/50">
        <div className="w-full max-w-md rounded-2xl border border-hack-line bg-hack-panel/80 p-8 shadow-2xl shadow-fuchsia-950/30 backdrop-blur-sm">
          <h2 className="font-display text-2xl font-semibold text-white">
            Create account
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            All fields except links and stack are required.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-3.5">
            {error ? (
              <div
                role="alert"
                className="rounded-lg border border-red-500/40 bg-red-950/40 px-3 py-2 text-sm text-red-200"
              >
                {error}
              </div>
            ) : null}

            <label className="block text-left text-sm font-medium text-slate-300">
              Name
              <input
                required
                value={form.name}
                onChange={setField("name")}
                className="mt-1.5 w-full rounded-lg border border-hack-line bg-hack-deep px-3 py-2.5 text-slate-100 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/30"
                placeholder="Alex Chen"
              />
            </label>
            <label className="block text-left text-sm font-medium text-slate-300">
              Email
              <input
                type="email"
                required
                autoComplete="email"
                value={form.email}
                onChange={setField("email")}
                className="mt-1.5 w-full rounded-lg border border-hack-line bg-hack-deep px-3 py-2.5 text-slate-100 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/30"
                placeholder="you@example.com"
              />
            </label>
            <label className="block text-left text-sm font-medium text-slate-300">
              Password
              <input
                type="password"
                required
                autoComplete="new-password"
                value={form.password}
                onChange={setField("password")}
                className="mt-1.5 w-full rounded-lg border border-hack-line bg-hack-deep px-3 py-2.5 text-slate-100 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/30"
                placeholder="At least 8 characters"
              />
            </label>
            <label className="block text-left text-sm font-medium text-slate-300">
              GitHub URL or username
              <input
                value={form.github}
                onChange={setField("github")}
                className="mt-1.5 w-full rounded-lg border border-hack-line bg-hack-deep px-3 py-2.5 text-slate-100 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/30"
                placeholder="github.com/you"
              />
            </label>
            <label className="block text-left text-sm font-medium text-slate-300">
              LinkedIn URL
              <input
                value={form.linkedin}
                onChange={setField("linkedin")}
                className="mt-1.5 w-full rounded-lg border border-hack-line bg-hack-deep px-3 py-2.5 text-slate-100 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/30"
                placeholder="linkedin.com/in/you"
              />
            </label>
            <label className="block text-left text-sm font-medium text-slate-300">
              Tech stack
              <input
                value={form.techStackInput}
                onChange={setField("techStackInput")}
                className="mt-1.5 w-full rounded-lg border border-hack-line bg-hack-deep px-3 py-2.5 text-slate-100 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/30"
                placeholder="React, Node.js, MongoDB"
              />
              <span className="mt-1 block text-xs font-normal text-slate-500">
                Comma-separated list
              </span>
            </label>

            <button
              type="submit"
              disabled={loading}
              className="mt-3 rounded-lg bg-gradient-to-r from-fuchsia-600 to-violet-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-fuchsia-900/40 transition hover:from-fuchsia-500 hover:to-violet-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Creating account…" : "Sign up"}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-slate-400">
            Already registered?{" "}
            <Link
              to="/"
              className="font-medium text-violet-400 hover:text-violet-300"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Signup;
