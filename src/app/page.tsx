"use client";

import { useState, useEffect } from "react";

export default function HomePage() {
  const [url, setUrl] = useState("");
  const [code, setCode] = useState("");
  const [links, setLinks] = useState([]);

  async function load() {
    const res = await fetch("/api/links");
    setLinks(await res.json());
  }

  useEffect(() => {
    load();
  }, []);

  async function handleCreate(e) {
    e.preventDefault();
    await fetch("/api/links", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url, code }),
    });
    setUrl("");
    setCode("");
    load();
  }

  return (
    <div className="p-10 max-w-2xl mx-auto space-y-8">
      <h1 className="text-3xl font-bold flex items-center gap-2">
        🔗 Create Short Link
      </h1>

      <form onSubmit={handleCreate} className="flex gap-2">
        <input
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="border p-2 flex-1 rounded"
          placeholder="Long URL"
          required
        />
        <input
          value={code}
          onChange={(e) => setCode(e.target.value)}
          className="border p-2 w-48 rounded"
          placeholder="Custom code (optional)"
        />
        <button className="bg-blue-500 text-white px-4 py-2 rounded">
          Create
        </button>
      </form>

      <h2 className="text-xl font-semibold">All Links</h2>

      <ul className="space-y-3">
        {links.map((l) => (
          <li
            key={l.code}
            className="p-3 border rounded bg-gray-50 flex justify-between"
          >
            <div>
              <a
                href={`/code/${l.code}`}
                className="text-blue-600 underline font-medium"
              >
                {l.code}
              </a>
              <p className="text-sm text-gray-700">{l.url}</p>
            </div>
            <span className="text-sm">{l.clicks} clicks</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
