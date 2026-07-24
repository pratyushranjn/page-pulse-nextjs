"use client";

import axios from "axios";
import { useState } from "react";
import ReportCard from "./components/ReportCard";
import { Report } from "./types/report";

export default function Home() {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<Report | null>(null);
  const [error, setError] = useState("");

  async function analyze() {
    setLoading(true);
    setError("");
    setReport(null);

    try {
      const { data } = await axios.post<Report>(
        "/api/audit",
        { url: url.trim() },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      setReport(data);
    } catch (err) {
      if (axios.isAxiosError(err)) {
        setError(err.response?.data?.message || err.message);
      } else {
        setError("Something went wrong.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white px-4 py-10">
      <div className="mx-auto max-w-5xl rounded-xl border border-slate-800 bg-slate-900 p-8 shadow-lg">

        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-blue-400">
            Page Pulse
          </h1>

          <p className="mt-2 text-slate-400">
            Analyze any website's SEO basics in seconds
          </p>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <input
            type="url"
            placeholder="https://example.com"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !loading) analyze();
            }}
            className="flex-1 rounded-lg border border-slate-700 bg-slate-800 px-4 py-3 text-white outline-none focus:border-blue-500"
          />

          <button
            onClick={analyze}
            disabled={loading || !url.trim()}
            className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-slate-700"
          >
            {loading ? "Analyzing..." : "Analyze"}
          </button>
        </div>

        {error && (
          <div className="mt-5 rounded-lg border border-red-500/40 bg-red-500/10 p-4 text-red-300">
            {error}
          </div>
        )}

        {report && <ReportCard report={report} />}

        <footer className="mt-10 border-t border-slate-800 pt-5 text-center text-sm text-slate-500">
          Built for{" "}
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-400 hover:underline"
          >
            Digital Heroes Training Task
          </a>
        </footer>
      </div>
    </main>
  );
}