"use client";

import { useState } from "react";
import Sidebar from "../../components/Sidebar";
import { useResources } from "../../context/ResourceContext";

export default function AIPage() {
  const { communities = [], requests = [] } = useResources();

  const [recommendations, setRecommendations] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function generateRecommendations() {
    setLoading(true);
    setError("");
    setRecommendations("");

    try {
      const response = await fetch("/api/recommend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ communities, requests }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "AI request failed.");
      }

      setRecommendations(
        data.recommendations || "No recommendations received."
      );
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Sidebar />

      <main className="min-h-screen w-full min-w-0 p-5 md:pl-72 md:pr-10 md:py-10">
        <div className="mx-auto w-full max-w-6xl">

          <h1 className="mb-2 text-3xl font-bold text-gray-800">
            AI Recommendations
          </h1>

          <p className="mb-8 text-gray-600">
            Smart recommendations for fair public resource allocation.
          </p>

          <div className="mb-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="rounded-xl bg-white p-6 shadow">
              <h2 className="text-lg font-semibold text-gray-700">
                Total Communities
              </h2>
              <p className="mt-2 text-3xl font-bold text-blue-600">
                {communities.length}
              </p>
            </div>

            <div className="rounded-xl bg-white p-6 shadow">
              <h2 className="text-lg font-semibold text-gray-700">
                Total Requests
              </h2>
              <p className="mt-2 text-3xl font-bold text-green-600">
                {requests.length}
              </p>
            </div>
          </div>

          <section className="rounded-xl bg-white p-6 shadow">
            <h2 className="mb-3 text-xl font-bold text-gray-800">
              Generate AI Suggestions
            </h2>

            <p className="mb-5 text-gray-600">
              Analyze community needs and resource requests to
              suggest fair allocation priorities.
            </p>

            <button
              onClick={generateRecommendations}
              disabled={loading}
              className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700 disabled:bg-gray-400"
            >
              {loading ? "Generating..." : "Generate Recommendations"}
            </button>
          </section>

          {error && (
            <div className="mt-6 break-words rounded-xl bg-red-100 p-5 text-red-700">
              <strong>Error:</strong> {error}
            </div>
          )}

          {recommendations && (
            <section className="mt-6 rounded-xl bg-white p-6 shadow">
              <h2 className="mb-4 text-xl font-bold text-gray-800">
                AI Generated Recommendations
              </h2>

              <div className="whitespace-pre-wrap break-words leading-7 text-gray-700">
                {recommendations}
              </div>
            </section>
          )}

        </div>
      </main>
    </div>
  );
}