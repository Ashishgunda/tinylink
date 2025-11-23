"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function DeleteLinkButton({ code }: { code: string }) {
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleDelete() {
    if (!confirm("Delete this short link? This action cannot be undone."))
      return;
    setLoading(true);
    try {
      const res = await fetch("/api/links", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code }),
      });
      if (res.ok) {
        router.push("/");
      } else {
        const text = await res.text();
        alert("Delete failed: " + text);
      }
    } catch (err) {
      alert("Delete failed: " + String(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      type="button"
      onClick={handleDelete}
      disabled={loading}
      className="inline-flex items-center px-3 py-1.5 bg-red-600 text-white rounded hover:bg-red-700 disabled:opacity-50"
    >
      {loading ? "Deleting..." : "Delete Link"}
    </button>
  );
}
