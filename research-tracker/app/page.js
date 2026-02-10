"use client";
import { useEffect, useState } from "react";

const DOMAINS = [
  "Computer Science",
  "Biology",
  "Physics",
  "Chemistry",
  "Mathematics",
  "Social Sciences",
];

const STAGES = [
  "Abstract Read",
  "Introduction Done",
  "Methodology Done",
  "Results Analyzed",
  "Fully Read",
  "Notes Completed",
];

const IMPACTS = ["High Impact", "Medium Impact", "Low Impact", "Unknown"];

export default function Home() {
  const [papers, setPapers] = useState([]);
  const [filters, setFilters] = useState({
    domain: [],
    readingStage: [],
    impactScore: [],
    dateRange: "all",
  });

  const [form, setForm] = useState({
    title: "",
    firstAuthor: "",
    domain: "Computer Science",
    readingStage: "Abstract Read",
    citationCount: 0,
    impactScore: "Unknown",
  });

  async function fetchPapers(activeFilters = filters) {
    const params = new URLSearchParams();

    activeFilters.domain.forEach((d) => params.append("domain", d));
    activeFilters.readingStage.forEach((s) =>
      params.append("readingStage", s)
    );
    activeFilters.impactScore.forEach((i) => params.append("impactScore", i));
    if (activeFilters.dateRange !== "all")
      params.set("dateRange", activeFilters.dateRange);

    const res = await fetch(`/api/papers?${params.toString()}`);
    const data = await res.json();
    setPapers(data);
  }

  useEffect(() => {
    fetchPapers();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    await fetch("/api/papers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    setForm({
      title: "",
      firstAuthor: "",
      domain: "Computer Science",
      readingStage: "Abstract Read",
      citationCount: 0,
      impactScore: "Unknown",
    });

    fetchPapers();
  }

  function toggleFilter(type, value) {
    setFilters((prev) => {
      const exists = prev[type].includes(value);
      const updated = exists
        ? prev[type].filter((v) => v !== value)
        : [...prev[type], value];

      const newFilters = { ...prev, [type]: updated };
      fetchPapers(newFilters);
      return newFilters;
    });
  }

  function setDateRange(value) {
    const newFilters = { ...filters, dateRange: value };
    setFilters(newFilters);
    fetchPapers(newFilters);
  }

  return (
   // <main className="p-6 max-w-6xl mx-auto space-y-6">
     <main className="p-4 md:p-6 max-w-7xl mx-auto space-y-6">

      <h1 className="text-3xl font-bold">📚 Research Paper Tracker</h1>

      {/* Add Paper Form container */}
      <form
        onSubmit={handleSubmit}
       // className="bg-white shadow p-4 rounded grid grid-cols-2 gap-3"
        className="bg-white shadow p-4 rounded grid grid-cols-1 md:grid-cols-2 gap-3"

      >
        <input
          className="border p-2 col-span-2"
          placeholder="Paper Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          required
        />

        <input
          className="border p-2 col-span-2"
          placeholder="First Author Name"
          value={form.firstAuthor}
          onChange={(e) => setForm({ ...form, firstAuthor: e.target.value })}
          required
        />

        <select
          className="border p-2"
          value={form.domain}
          onChange={(e) => setForm({ ...form, domain: e.target.value })}
        >
          {DOMAINS.map((d) => (
            <option key={d}>{d}</option>
          ))}
        </select>

        <select
          className="border p-2"
          value={form.readingStage}
          onChange={(e) => setForm({ ...form, readingStage: e.target.value })}
        >
          {STAGES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>

        <input
          type="number"
          className="border p-2"
          placeholder="Citation Count"
          value={form.citationCount}
          onChange={(e) =>
            setForm({ ...form, citationCount: Number(e.target.value) })
          }
        />

        <select
          className="border p-2"
          value={form.impactScore}
          onChange={(e) => setForm({ ...form, impactScore: e.target.value })}
        >
          {IMPACTS.map((i) => (
            <option key={i}>{i}</option>
          ))}
        </select>

        <button className="bg-black text-white px-4 py-2 rounded col-span-2">
          ➕ Add Paper
        </button>
      </form>

      {/* Filters */}
      <section className="bg-gray-50 p-4 rounded shadow space-y-4">
        <h2 className="font-semibold text-lg">🔍 Filters</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">

         
          {/* Domain */}
          <div>
            <p className="font-medium mb-1">Domain</p>
            {DOMAINS.map((d) => (
              <label key={d} className="block text-sm">
                <input
                  type="checkbox"
                  className="mr-1"
                  checked={filters.domain.includes(d)}
                  onChange={() => toggleFilter("domain", d)}
                />
                {d}
              </label>
            ))}
          </div>

          {/* Reading Stage */}
          <div>
            <p className="font-medium mb-1">Reading Stage</p>
            {STAGES.map((s) => (
              <label key={s} className="block text-sm">
                <input
                  type="checkbox"
                  className="mr-1"
                  checked={filters.readingStage.includes(s)}
                  onChange={() => toggleFilter("readingStage", s)}
                />
                {s}
              </label>
            ))}
          </div>

          {/* Impact Score */}
          <div>
            <p className="font-medium mb-1">Impact Score</p>
            {IMPACTS.map((i) => (
              <label key={i} className="block text-sm">
                <input
                  type="checkbox"
                  className="mr-1"
                  checked={filters.impactScore.includes(i)}
                  onChange={() => toggleFilter("impactScore", i)}
                />
                {i}
              </label>
            ))}
          </div>

          {/* Date Added */}
          <div>
            <p className="font-medium mb-1">Date Added</p>
            {[
              { label: "All Time", value: "all" },
              { label: "This Week", value: "week" },
              { label: "This Month", value: "month" },
              { label: "Last 3 Months", value: "3months" },
            ].map((d) => (
              <label key={d.value} className="block text-sm">
                <input
                  type="radio"
                  name="dateRange"
                  className="mr-1"
                  checked={filters.dateRange === d.value}
                  onChange={() => setDateRange(d.value)}
                />
                {d.label}
              </label>
            ))}
          </div>
        </div>
      </section>

      {/* Paper List */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">📄 Paper Library</h2>
        {/* {papers.length === 0 && <p>No papers found.</p>} */}
        {papers.length === 0 && (
          <p className="text-gray-500 italic">No papers found. Add your first paper above.</p>
         )}

        {papers.map((p) => (
          <div
            key={p._id}
           className="border rounded p-3 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2"

          >
            <div>
              <p className="font-bold">{p.title}</p>
              <p className="text-sm text-gray-600">
                {p.firstAuthor} • {p.domain} • {p.readingStage}
              </p>
            </div>
            <div className="text-sm text-gray-700">
              Citations: {p.citationCount} | {p.impactScore}
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
