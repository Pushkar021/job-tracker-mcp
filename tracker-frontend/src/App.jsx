
import { useState, useEffect } from "react";

const API = "/applications";
const statuses = ["APPLIED", "INTERVIEW", "OFFERED", "REJECTED"];

export default function App() {
  const [apps, setApps] = useState([]);
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [filter, setFilter] = useState("ALL");
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [modal, setModal] = useState(false);
  const [saving, setSaving] = useState(false);

  async function request(url, options) {
    const res = await fetch(url, options);
    if (!res.ok) throw new Error(`Request failed: ${res.status}`);
    return res.json();
  }

  async function load() {
    try {
      setLoading(true);
      setError("");
      setApps(await request(API));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);
  useEffect(() => {
  function move(e) {
    document.documentElement.style.setProperty(
      "--mouse-x", `${e.clientX}px`
    );
    document.documentElement.style.setProperty(
      "--mouse-y", `${e.clientY}px`
    );
  }

  window.addEventListener("pointermove", move);

  return () =>
    window.removeEventListener("pointermove", move);
}, []);

  useEffect(() => {
    function close(e) {
      if (e.key === "Escape" && !saving) setModal(false);
    }
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [saving]);

  async function add(e) {
    e.preventDefault();
    if (!company.trim() || !role.trim()) return;

    try {
      setSaving(true);
      setError("");

      await request(API, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          company: company.trim(),
          role: role.trim()
        })
      });

      setCompany("");
      setRole("");
      setModal(false);
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function update(id, status) {
    try {
      setError("");

      const updated = await request(`${API}/${id}/status`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
      });

      setApps(old => old.map(a => a.id === id ? updated : a));
    } catch (err) {
      setError(err.message);
    }
  }

  const filtered = apps.filter(a =>
    (filter === "ALL" || a.status === filter) &&
    `${a.company} ${a.role}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const stats = [
    ["Total applications", apps.length],
    ...statuses.map(s => [
      s.charAt(0) + s.slice(1).toLowerCase(),
      apps.filter(a => a.status === s).length
    ])
  ];

  return (
    <>
      <style>{`
        * { box-sizing: border-box; }

        :root {
          font-family: Arial, Helvetica, sans-serif;
          color-scheme: dark;
          font-synthesis: none;
        }

        body {
          margin: 0;
          background: #000;
          color: #ededed;
          font-size: 14px;
          min-width: 320px;
        }

        #root {
          width: 100%;
          max-width: none;
          margin: 0;
          padding: 0;
          text-align: left;
        }

        button, input, select {
          font: inherit;
        }

        button, select {
          cursor: pointer;
        }

        button {
          background: #000;
          color: #ededed;
          border: 1px solid #333;
          border-radius: 6px;
          padding: 9px 14px;
          font-size: 13px;
          transition: background 150ms, border-color 150ms;
        }

        button:hover {
          background: #171717;
          border-color: #555;
        }

        button:disabled {
          opacity: .5;
          cursor: not-allowed;
        }

        .primary {
          background: #ededed;
          color: #000;
          border-color: #ededed;
          font-weight: 500;
        }

        .primary:hover {
          background: #ccc;
          border-color: #ccc;
        }

        .topbar {
          height: 64px;
          border-bottom: 1px solid #262626;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 32px;
        }

        .brand {
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .brand strong {
          font-size: 16px;
          letter-spacing: -.5px;
        }

        .triangle {
          width: 0;
          height: 0;
          border-left: 11px solid transparent;
          border-right: 11px solid transparent;
          border-bottom: 19px solid #fff;
        }

        .slash {
          color: #444;
          font-size: 22px;
          font-weight: 300;
        }

        .muted { color: #888; }

        .avatar {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background: #242424;
          border: 1px solid #444;
          display: grid;
          place-items: center;
          font-size: 11px;
        }

        .navigation {
          display: flex;
          gap: 26px;
          padding: 0 32px;
          border-bottom: 1px solid #262626;
        }

        .nav-item {
          padding: 15px 0;
          font-size: 13px;
          border-bottom: 2px solid transparent;
          color: #888;
        }

        .nav-item.selected {
          color: #fff;
          border-color: #fff;
        }

        main {
          max-width: 1200px;
          margin: auto;
          padding: 42px 28px;
          animation: appear 220ms ease;
        }

        .heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 15px;
          margin-bottom: 28px;
        }

        h1 {
          font-size: 28px;
          letter-spacing: -1.2px;
          font-weight: 600;
          margin: 0 0 8px;
        }

        p {
          color: #888;
          font-size: 13px;
          margin: 0;
          line-height: 1.6;
        }

        .stats {
          display: grid;
          grid-template-columns: repeat(5, 1fr);
          border: 1px solid #292929;
          border-radius: 8px;
          margin-bottom: 36px;
          overflow: hidden;
        }

        .stat {
          padding: 22px;
          border-right: 1px solid #292929;
        }

        .stat:last-child {
          border-right: 0;
        }

        .stat-label {
          font-size: 12px;
          color: #999;
        }

        .stat-value {
          font-size: 32px;
          letter-spacing: -1.5px;
          font-weight: 500;
          margin-top: 12px;
          font-variant-numeric: tabular-nums;
        }

        .section-title {
          font-size: 17px;
          font-weight: 500;
          margin-bottom: 18px;
        }

        .toolbar {
          display: flex;
          gap: 10px;
          margin-bottom: 18px;
        }

        .search {
          flex: 1;
          display: flex;
          align-items: center;
          border: 1px solid #333;
          border-radius: 6px;
          padding: 0 12px;
          gap: 10px;
          color: #777;
        }

        .search:focus-within {
          border-color: #777;
        }

        .search input {
          width: 100%;
          background: transparent;
          color: #eee;
          border: 0;
          padding: 11px 0;
          outline: none;
          font-size: 13px;
        }

        select {
          background: #000;
          color: #ccc;
          border: 1px solid #333;
          border-radius: 6px;
          padding: 8px 10px;
          font-size: 12px;
        }

        .table-container {
          border: 1px solid #292929;
          border-radius: 8px;
          overflow-x: auto;
        }

        table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
          white-space: nowrap;
        }

        thead {
          background: #0a0a0a;
        }

        th {
          color: #888;
          font-size: 12px;
          font-weight: 400;
          padding: 14px 18px;
          border-bottom: 1px solid #292929;
        }

        td {
          padding: 14px 18px;
          border-bottom: 1px solid #1f1f1f;
          font-size: 13px;
        }

        tbody tr {
          transition: background 150ms;
        }

        tbody tr:hover {
          background: #0c0c0c;
        }

        tbody tr:last-child td {
          border-bottom: 0;
        }

        .company {
          display: flex;
          align-items: center;
          gap: 12px;
          font-weight: 500;
        }

        .company-icon {
          width: 30px;
          height: 30px;
          border: 1px solid #333;
          border-radius: 6px;
          background: #111;
          display: grid;
          place-items: center;
          color: #aaa;
          font-size: 12px;
        }

        .role {
          color: #999;
        }

        .status {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #777;
          flex-shrink: 0;
        }

        .dot.INTERVIEW { background: #e5b45c; }
        .dot.OFFERED { background: #45a875; }
        .dot.REJECTED { background: #d45b5b; }

        .status select {
          border-color: transparent;
          background: transparent;
          text-transform: capitalize;
        }

        .status select:hover {
          border-color: #333;
        }

        .empty {
          text-align: center;
          padding: 55px;
          color: #888;
        }

        .bottom {
          display: flex;
          justify-content: space-between;
          margin-top: 18px;
          color: #777;
          font-size: 12px;
        }

        .error {
          padding: 12px;
          border: 1px solid #633;
          color: #f99;
          border-radius: 6px;
          margin-bottom: 16px;
        }

        .overlay {
          position: fixed;
          inset: 0;
          background: #000b;
          display: grid;
          place-items: center;
          z-index: 10;
          padding: 20px;
          animation: appear 150ms ease;
        }

        .dialog {
          width: 100%;
          max-width: 440px;
          background: #0a0a0a;
          border: 1px solid #333;
          border-radius: 12px;
          padding: 25px;
          box-shadow: 0 20px 80px #000;
          animation: open 180ms ease;
        }

        .dialog h2 {
          font-size: 19px;
          font-weight: 500;
          margin: 0 0 10px;
          letter-spacing: -.5px;
        }

        .dialog label {
          display: block;
          font-size: 13px;
          margin: 20px 0 8px;
        }

        .dialog input {
          width: 100%;
          background: #000;
          color: #eee;
          border: 1px solid #333;
          border-radius: 6px;
          padding: 12px;
          outline: none;
        }

        .dialog input:focus {
          border-color: #888;
        }

        .actions {
          display: flex;
          justify-content: flex-end;
          gap: 10px;
          margin-top: 26px;
        }

        :focus-visible {
          outline: 2px solid #888;
          outline-offset: 3px;
        }

        @keyframes appear {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes open {
          from { opacity: 0; transform: scale(.98); }
          to { opacity: 1; transform: scale(1); }
        }

        @media (max-width: 700px) {
          .topbar, .navigation { padding-left: 18px; padding-right: 18px; }
          .workspace { display: none; }
          main { padding: 25px 16px; }
          .stats { grid-template-columns: repeat(2, 1fr); }
          .stat { border-bottom: 1px solid #292929; padding: 18px; }
          .toolbar { flex-wrap: wrap; }
          .search { min-width: 180px; }
          .heading { flex-wrap: wrap; }
        }

        @media (prefers-reduced-motion: reduce) {
          *, *::before, *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>


      <div className="snowfall" aria-hidden="true">
  {Array.from({ length: 35 }, (_, i) => (
    <span
      key={i}
      className="snowflake"
      style={{
        left: `${(i * 37.7) % 100}%`,
        width: `${2 + i % 3}px`,
        height: `${2 + i % 3}px`,
        animationDuration: `${10 + i % 12}s`,
        animationDelay: `-${i * 1.3}s`,
        opacity: 0.15 + (i % 5) * 0.1
      }}
    />
  ))}
</div>

      <header className="topbar">
        <div className="brand">
          <div className="triangle" />
          <strong>Tracker</strong>
          <span className="slash">/</span>
          <span className="muted workspace">Personal workspace</span>
        </div>
        <div className="avatar">PP</div>
      </header>

      <nav className="navigation">
        <span className="nav-item selected">Overview</span>
      </nav>

      <main>
        <div className="heading">
          <div>
            <h1>Overview</h1>
            <p>Manage and track your internship applications.</p>
          </div>
          <button className="primary" onClick={() => setModal(true)}>
            Add application
          </button>
        </div>

        <section className="stats">
          {stats.map(([label, value]) => (
            <div className="stat" key={label}>
              <div className="stat-label">{label}</div>
              <div className="stat-value">{value}</div>
            </div>
          ))}
        </section>

        <div className="section-title">Applications</div>

        <div className="toolbar">
          <div className="search">
            <svg width="15" height="15" viewBox="0 0 24 24"
              fill="none" stroke="currentColor" strokeWidth="1.7">
              <circle cx="10" cy="10" r="7" />
              <path d="M15 15l6 6" />
            </svg>
            <input
              aria-label="Search applications"
              placeholder="Search applications..."
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>

          <select aria-label="Filter status" value={filter}
            onChange={e => setFilter(e.target.value)}>
            <option value="ALL">All statuses</option>
            {statuses.map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>

          <button onClick={load} disabled={loading}>
            {loading ? "Loading..." : "Refresh"}
          </button>
        </div>

        {error && !modal && <div className="error">{error}</div>}

        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Company</th>
                <th>Position</th>
                <th>Status</th>
                <th>ID</th>
              </tr>
            </thead>

            <tbody>
              {filtered.map(a => (
                <tr key={a.id}>
                  <td>
                    <div className="company">
                      <div className="company-icon">
                        {a.company.charAt(0).toUpperCase()}
                      </div>
                      {a.company}
                    </div>
                  </td>
                  <td className="role">{a.role || "—"}</td>
                  <td>
                    <div className="status">
                      <span className={`dot ${a.status}`} />
                      <select
                        aria-label={`Status for ${a.company}`}
                        value={a.status}
                        onChange={e => update(a.id, e.target.value)}
                      >
                        {statuses.map(s => (
                          <option key={s} value={s}>
                            {s.charAt(0) + s.slice(1).toLowerCase()}
                          </option>
                        ))}
                      </select>
                    </div>
                  </td>
                  <td className="muted">#{a.id}</td>
                </tr>
              ))}

              {!filtered.length && (
                <tr>
                  <td className="empty" colSpan={4}>
                    {loading ? "Loading applications..." : "No applications found."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="bottom">
          <span>Showing {filtered.length} of {apps.length} applications</span>
          <span>Tracker v1.0</span>
        </div>
      </main>

      {modal && (
        <div className="overlay" onClick={() => !saving && setModal(false)}>
          <form
            className="dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="dialog-title"
            onClick={e => e.stopPropagation()}
            onSubmit={add}
          >
            <h2 id="dialog-title">Add application</h2>
            <p>Create a new internship application.</p>

            {error && <div className="error">{error}</div>}

            <label htmlFor="company">Company name</label>
            <input
              id="company"
              autoFocus
              required
              placeholder="e.g. Simform"
              value={company}
              onChange={e => setCompany(e.target.value)}
            />

            <label htmlFor="role">Position</label>
            <input
              id="role"
              required
              placeholder="e.g. Backend Developer Intern"
              value={role}
              onChange={e => setRole(e.target.value)}
            />

            <div className="actions">
              <button type="button" disabled={saving}
                onClick={() => setModal(false)}>
                Cancel
              </button>
              <button className="primary" disabled={saving}>
                {saving ? "Adding..." : "Add application"}
              </button>
            </div>
          </form>
        </div>
      )}
    </>
  );
}
