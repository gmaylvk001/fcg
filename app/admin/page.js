"use client";

import { useEffect, useState } from "react";

const initialFilters = { search: "", interest: "", from: "", to: "" };

function formatDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? "Unknown date"
    : date.toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
      timeZone: "Asia/Kolkata",
    });
}

export default function AdminPage() {
  const [filters, setFilters] = useState(initialFilters);
  const [draftFilters, setDraftFilters] = useState(initialFilters);
  const [enquiries, setEnquiries] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, pageSize: 10, total: 0, totalPages: 1 });
  const [pageSize, setPageSize] = useState(10);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();
    const query = new URLSearchParams({
      page: String(pagination.page),
      pageSize: String(pageSize),
    });

    Object.entries(filters).forEach(([key, value]) => {
      if (value) query.set(key, value);
    });

    async function loadEnquiries() {
      setLoading(true);
      setError("");

      try {
        const response = await fetch(`/api/admin/enquiries?${query}`, {
          cache: "no-store",
          credentials: "same-origin",
          signal: controller.signal,
        });
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.error || "Unable to load enquiries.");
        }

        setEnquiries(result.enquiries);
        setPagination(result.pagination);
      } catch (loadError) {
        if (loadError.name !== "AbortError") {
          setError(loadError.message || "Unable to load enquiries.");
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadEnquiries();
    return () => controller.abort();
  }, [filters, pageSize, pagination.page]);

  function applyFilters(event) {
    event.preventDefault();
    setPagination((current) => ({ ...current, page: 1 }));
    setFilters(draftFilters);
  }

  function clearFilters() {
    setDraftFilters(initialFilters);
    setFilters(initialFilters);
    setPagination((current) => ({ ...current, page: 1 }));
  }

  async function signOut() {
    setError("");

    try {
      const response = await fetch("/api/admin/logout", {
        method: "POST",
        credentials: "same-origin",
      });
      if (!response.ok) {
        throw new Error("Unable to sign out. Please try again.");
      }
      window.location.assign("/admin/login");
    } catch (signOutError) {
      setError(signOutError.message || "Unable to sign out.");
    }
  }

  return (
    <main className="admin-page">
      <div className="admin-container">
        <header className="admin-heading">
          <div>
            <span className="eyebrow">First Choice Gold</span>
            <h1>Enquiry dashboard</h1>
            <p>Review and filter customer enquiries.</p>
          </div>
          <div className="admin-heading-actions">
            <a className="admin-home-link" href="/">View website</a>
            <button type="button" className="admin-clear-button" onClick={signOut}>Sign out</button>
          </div>
        </header>

        <form className="admin-filters" onSubmit={applyFilters}>
          <label>
            Search
            <input
              type="search"
              placeholder="Name, phone or email"
              value={draftFilters.search}
              onChange={(event) => setDraftFilters({ ...draftFilters, search: event.target.value })}
            />
          </label>
          <label>
            Enquiry type
            <select
              value={draftFilters.interest}
              onChange={(event) => setDraftFilters({ ...draftFilters, interest: event.target.value })}
            >
              <option value="">All enquiry types</option>
              <option>Gold valuation</option>
              <option>Sell old gold</option>
              <option>Gold exchange</option>
              <option>Other enquiry</option>
            </select>
          </label>
          <label>
            From
            <input
              type="date"
              value={draftFilters.from}
              onChange={(event) => setDraftFilters({ ...draftFilters, from: event.target.value })}
            />
          </label>
          <label>
            To
            <input
              type="date"
              value={draftFilters.to}
              onChange={(event) => setDraftFilters({ ...draftFilters, to: event.target.value })}
            />
          </label>
          <div className="admin-filter-actions">
            <button type="submit" className="admin-primary-button">Apply filters</button>
            <button type="button" className="admin-clear-button" onClick={clearFilters}>Clear</button>
          </div>
        </form>

        <section className="admin-results" aria-labelledby="admin-results-title">
          <div className="admin-results-heading">
            <h2 id="admin-results-title">Enquiries <span>{pagination.total}</span></h2>
            <label>
              Rows per page
              <select value={pageSize} onChange={(event) => {
                setPageSize(Number(event.target.value));
                setPagination((current) => ({ ...current, page: 1 }));
              }}>
                <option value={10}>10</option>
                <option value={25}>25</option>
                <option value={50}>50</option>
              </select>
            </label>
          </div>

          {error && <p className="admin-error" role="alert">{error}</p>}

          <div className="admin-table-wrap">
            <table className="admin-table">
              <thead>
                <tr><th>Customer</th><th>Phone</th><th>Email</th><th>Interest</th><th>Received</th></tr>
              </thead>
              <tbody>
                {enquiries.map((enquiry) => (
                  <tr key={enquiry.id}>
                    <td>{enquiry.name || "—"}</td>
                    <td><a href={`tel:${enquiry.phone}`}>{enquiry.phone || "—"}</a></td>
                    <td>{enquiry.email ? <a href={`mailto:${enquiry.email}`}>{enquiry.email}</a> : "—"}</td>
                    <td>{enquiry.interest || "—"}</td>
                    <td>{formatDate(enquiry.createdAt)}</td>
                  </tr>
                ))}
                {!loading && enquiries.length === 0 && !error && (
                  <tr><td className="admin-empty" colSpan="5">No enquiries match these filters.</td></tr>
                )}
              </tbody>
            </table>
            {loading && <p className="admin-loading" role="status">Loading enquiries…</p>}
          </div>

          <div className="admin-pagination">
            <span>
              {pagination.total === 0
                ? "No results"
                : `Page ${pagination.page} of ${pagination.totalPages} · ${pagination.total} total`}
            </span>
            <div>
              <button
                type="button"
                onClick={() => setPagination((current) => ({ ...current, page: current.page - 1 }))}
                disabled={loading || pagination.page <= 1}
              >
                Previous
              </button>
              <button
                type="button"
                onClick={() => setPagination((current) => ({ ...current, page: current.page + 1 }))}
                disabled={loading || pagination.page >= pagination.totalPages}
              >
                Next
              </button>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
