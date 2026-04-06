import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { api, authHeaders } from "./api/client";

function chipList(items) {
  if (!items?.length) return "—";
  return items.join(", ");
}

export default function Dashboard() {
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");
  const headers = useMemo(() => ({ headers: authHeaders() }), []);

  const [techInput, setTechInput] = useState("");
  const [techQuery, setTechQuery] = useState("");
  const [users, setUsers] = useState([]);
  const [incoming, setIncoming] = useState([]);
  const [pending, setPending] = useState([]);
  const [accepted, setAccepted] = useState([]);
  const [banner, setBanner] = useState(null);
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState(null);
  const bannerTimer = useRef(0);

  const showBanner = useCallback((message, tone = "ok") => {
    setBanner({ message, tone });
    window.clearTimeout(bannerTimer.current);
    bannerTimer.current = window.setTimeout(() => setBanner(null), 4200);
  }, []);

  const loadAll = useCallback(async () => {
    setLoading(true);
    try {
      const params = techQuery.trim()
        ? { params: { tech: techQuery.trim() } }
        : undefined;
      const [uRes, inRes, penRes, accRes] = await Promise.all([
        api.get("/users", { ...headers, ...params }),
        api.get("/requests/incoming", headers),
        api.get("/requests/sent", headers),
        api.get("/requests/accepted", headers),
      ]);
      setUsers(uRes.data);
      setIncoming(inRes.data);
      setPending(penRes.data);
      setAccepted(accRes.data);
    } catch {
      showBanner("Session expired or network error. Sign in again.", "err");
      localStorage.removeItem("token");
      localStorage.removeItem("userId");
      navigate("/", { replace: true });
    } finally {
      setLoading(false);
    }
  }, [headers, navigate, showBanner, techQuery]);

  useEffect(() => {
    loadAll();
  }, [loadAll]);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    navigate("/", { replace: true });
  };

  const sendRequest = async (id) => {
    setActionId(id);
    try {
      await api.post("/requests/send", { receiverId: id }, headers);
      showBanner("Request sent.");
      loadAll();
    } catch (err) {
      const msg = err.response?.data?.message || "Could not send request.";
      showBanner(msg, "err");
    } finally {
      setActionId(null);
    }
  };

  const acceptRequest = async (id) => {
    setActionId(id);
    try {
      await api.put(`/requests/accept/${id}`, {}, headers);
      showBanner("You are now connected.");
      loadAll();
    } catch {
      showBanner("Could not accept request.", "err");
    } finally {
      setActionId(null);
    }
  };

  const others = users.filter((u) => u._id !== userId);

  return (
    <div className="min-h-svh bg-hack-deep">
      <header className="sticky top-0 z-20 border-b border-hack-line bg-hack-deep/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-violet-500 to-cyan-400 font-display text-sm font-bold text-white shadow-lg shadow-violet-900/50">
              H
            </div>
            <div>
              <h1 className="font-display text-lg font-semibold text-white">
                HackMate
              </h1>
              <p className="text-xs text-slate-500">Find your hackathon crew</p>
            </div>
          </div>
          <button
            type="button"
            onClick={logout}
            className="rounded-lg border border-hack-line bg-hack-panel px-3 py-2 text-sm font-medium text-slate-300 transition hover:border-slate-500 hover:text-white"
          >
            Log out
          </button>
        </div>
      </header>

      {banner ? (
        <div
          className={`mx-auto max-w-6xl px-4 pt-4 sm:px-6 ${
            banner.tone === "err" ? "text-red-300" : "text-emerald-300"
          }`}
        >
          <div
            role="status"
            className={`rounded-lg border px-3 py-2 text-sm ${
              banner.tone === "err"
                ? "border-red-500/40 bg-red-950/50"
                : "border-emerald-500/40 bg-emerald-950/40"
            }`}
          >
            {banner.message}
          </div>
        </div>
      ) : null}

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[1fr_340px]">
          <section className="rounded-2xl border border-hack-line bg-hack-panel/60 p-6 shadow-xl shadow-black/20">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="font-display text-xl font-semibold text-white">
                  Discover hackers
                </h2>
                <p className="mt-1 text-sm text-slate-400">
                  Filter by a technology to narrow the list (matches backend{" "}
                  <code className="rounded bg-hack-deep px-1 text-xs text-violet-300">
                    ?tech=
                  </code>
                  ).
                </p>
              </div>
              <div className="flex w-full flex-col gap-2 sm:w-64">
                <label className="text-left text-xs font-medium uppercase tracking-wide text-slate-500">
                  Tech filter
                </label>
                <div className="flex gap-2">
                  <input
                    value={techInput}
                    onChange={(e) => setTechInput(e.target.value)}
                    onKeyDown={(e) =>
                      e.key === "Enter" && setTechQuery(techInput.trim())
                    }
                    placeholder="e.g. React"
                    className="min-w-0 flex-1 rounded-lg border border-hack-line bg-hack-deep px-3 py-2 text-sm text-slate-100 outline-none focus:border-violet-500 focus:ring-2 focus:ring-violet-500/25"
                  />
                  <button
                    type="button"
                    onClick={() => setTechQuery(techInput.trim())}
                    className="shrink-0 rounded-lg bg-violet-600 px-3 py-2 text-sm font-medium text-white hover:bg-violet-500"
                  >
                    Apply
                  </button>
                </div>
              </div>
            </div>

            {loading ? (
              <p className="mt-10 text-center text-sm text-slate-500">
                Loading…
              </p>
            ) : others.length === 0 ? (
              <p className="mt-10 text-center text-sm text-slate-500">
                No one else matches this filter yet.
              </p>
            ) : (
              <ul className="mt-6 space-y-3">
                {others.map((u) => (
                  <li
                    key={u._id}
                    className="flex flex-col gap-3 rounded-xl border border-hack-line bg-hack-deep/50 p-4 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <div className="min-w-0 text-left">
                      <p className="font-medium text-white">{u.name}</p>
                      <p className="mt-1 text-sm text-slate-400">
                        {chipList(u.techStack)}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-3 text-xs">
                        {u.github ? (
                          <a
                            href={
                              u.github.startsWith("http")
                                ? u.github
                                : `https://github.com/${u.github.replace(/^@/, "")}`
                            }
                            target="_blank"
                            rel="noreferrer"
                            className="text-violet-400 hover:text-violet-300"
                          >
                            GitHub
                          </a>
                        ) : null}
                        {u.linkedin ? (
                          <a
                            href={
                              u.linkedin.startsWith("http")
                                ? u.linkedin
                                : `https://${u.linkedin}`
                            }
                            target="_blank"
                            rel="noreferrer"
                            className="text-cyan-400 hover:text-cyan-300"
                          >
                            LinkedIn
                          </a>
                        ) : null}
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={actionId === u._id}
                      onClick={() => sendRequest(u._id)}
                      className="shrink-0 rounded-lg bg-gradient-to-r from-violet-600 to-fuchsia-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-violet-900/40 hover:from-violet-500 hover:to-fuchsia-500 disabled:opacity-50"
                    >
                      {actionId === u._id ? "Sending…" : "Send request"}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <aside className="space-y-6">
            <Panel title="Incoming requests" empty="No pending invites.">
              {incoming.map((r) => (
                <div
                  key={r._id}
                  className="flex items-start justify-between gap-3 rounded-xl border border-hack-line bg-hack-deep/40 p-3"
                >
                  <div className="min-w-0 text-left">
                    <p className="font-medium text-white">{r.sender?.name}</p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {chipList(r.sender?.techStack)}
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled={actionId === r._id}
                    onClick={() => acceptRequest(r._id)}
                    className="shrink-0 rounded-md bg-emerald-600 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500 disabled:opacity-50"
                  >
                    {actionId === r._id ? "…" : "Accept"}
                  </button>
                </div>
              ))}
            </Panel>

            <Panel title="Waiting on them" empty="No outgoing pending requests.">
              {pending.map((p) => (
                <div
                  key={p._id}
                  className="rounded-xl border border-hack-line bg-hack-deep/40 p-3 text-left"
                >
                  <p className="font-medium text-white">{p.receiver?.name}</p>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {chipList(p.receiver?.techStack)}
                  </p>
                </div>
              ))}
            </Panel>

            <Panel title="Connections" empty="Accepted teammates appear here.">
              {accepted.map((a) => {
                const other =
                  a.sender?._id === userId ? a.receiver : a.sender;
                return (
                  <div
                    key={a._id}
                    className="rounded-xl border border-hack-line bg-hack-deep/40 p-3 text-left"
                  >
                    <p className="font-medium text-white">{other?.name}</p>
                    <p className="mt-0.5 text-xs text-slate-500">
                      {chipList(other?.techStack)}
                    </p>
                  </div>
                );
              })}
            </Panel>
          </aside>
        </div>
      </main>
    </div>
  );
}

function Panel({ title, empty, children }) {
  const items = Array.isArray(children) ? children : [children];
  const hasContent = items.some(Boolean);
  return (
    <section className="rounded-2xl border border-hack-line bg-hack-panel/60 p-5 shadow-lg shadow-black/15">
      <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-slate-400">
        {title}
      </h3>
      <div className="mt-4 space-y-2">
        {hasContent ? (
          children
        ) : (
          <p className="text-sm text-slate-600">{empty}</p>
        )}
      </div>
    </section>
  );
}
