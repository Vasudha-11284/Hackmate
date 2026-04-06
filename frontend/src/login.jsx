import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { EncryptedText } from "./components/ui/encrypted-text";
import { api } from "./api/client";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || "/dashboard";

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const res = await api.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("userId", res.data.user._id);
      navigate(from, { replace: true });
    } catch (err) {
      const msg =
        err.response?.data?.message || "Could not sign in. Try again.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-svh flex-col md:flex-row">
      <div className="relative flex flex-1 flex-col justify-center overflow-hidden bg-gradient-to-br from-violet-950 via-slate-950 to-cyan-950 px-8 py-14 md:px-14">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-violet-600/25 via-transparent to-transparent" />
        <div className="relative z-10 max-w-xl">
          <p className="font-display text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl">
            <EncryptedText
              text="WELCOME TO HACKMATE"
              encryptedClassName="text-violet-300/50"
              revealedClassName="text-white"
              revealDelayMs={45}
            />
          </p>
          <h3 className="mt-6 font-display text-lg font-medium text-cyan-200/90 md:text-xl">
            <EncryptedText
              text="Team up. Build fast. Win hackathons together."
              encryptedClassName="text-slate-500"
              revealedClassName="text-cyan-100/90"
              revealDelayMs={40}
            />
          </h3>
        </div>
      </div>

      <div className="flex flex-1 items-center justify-center bg-hack-deep px-6 py-12 md:bg-hack-panel/50">
        <div className="w-full max-w-md rounded-2xl border border-hack-line bg-hack-panel/80 p-8 shadow-2xl shadow-violet-950/40 backdrop-blur-sm">
          <h2 className="font-display text-2xl font-semibold text-white">
            Sign in
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Use the email and password you registered with.
          </p>

          <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
            {error ? (
              <div
                role="alert"
                className="rounded-lg border border-red-500/40 bg-red-950/40 px-3 py-2 text-sm text-red-200"
              >
                {error}
              </div>
            ) : null}
            <label className="block text-left text-sm font-medium text-slate-300">
              Email
              <input
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-hack-line bg-hack-deep px-3 py-2.5 text-slate-100 outline-none ring-violet-500/0 transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/30"
                placeholder="you@example.com"
              />
            </label>
            <label className="block text-left text-sm font-medium text-slate-300">
              Password
              <input
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-hack-line bg-hack-deep px-3 py-2.5 text-slate-100 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/30"
                placeholder="••••••••"
              />
            </label>
            <button
              type="submit"
              disabled={loading}
              className="mt-2 rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-900/40 transition hover:from-violet-500 hover:to-fuchsia-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Signing in…" : "Sign in"}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-slate-400">
            No account yet?{" "}
            <Link
              to="/signup"
              className="font-medium text-violet-400 hover:text-violet-300"
            >
              Create one
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Login;
