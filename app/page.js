"use client";

import Link from "next/link";
import Sidebar from "../components/Sidebar";
import StatCard from "../components/StatCard";
import { useResources } from "../context/ResourceContext";

export default function Dashboard() {
  const { communities, requests } = useResources();

  const pendingRequests = requests.filter(
    (request) => request.status === "Pending"
  ).length;

  return (
    <div className="min-h-screen md:pl-64">

      <Sidebar />

      <main className="p-5 md:p-8">

        {/* Header */}

        <div className="mb-8">
          <p className="text-sm text-violet-600">
            EquiResource / Overview
          </p>

          <h1 className="text-3xl font-bold mt-2">
            Dashboard
          </h1>

          <p className="text-gray-500 mt-2">
            Monitor community needs and public resource requests.
          </p>
        </div>

        {/* Statistics */}

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">

          <StatCard
            label="Total Communities"
            value={communities.length}
            detail="Registered communities"
            icon="♧"
          />

          <StatCard
            label="Resource Sectors"
            value="6"
            detail="Major public service sectors"
            icon="▤"
          />

          <StatCard
            label="Total Requests"
            value={requests.length}
            detail="Recorded resource requests"
            icon="☷"
          />

          <StatCard
            label="Pending Requests"
            value={pendingRequests}
            detail="Awaiting review"
            icon="◷"
          />

        </div>

        {/* Quick Actions */}

        <div className="grid gap-6 mt-8 lg:grid-cols-2">

          <div className="bg-white rounded-2xl p-6 border border-violet-100">

            <h2 className="text-lg font-bold mb-5">
              Quick Actions
            </h2>

            <div className="grid grid-cols-2 gap-4">

              <Link href="/communities"
                className="p-4 rounded-xl bg-violet-50 text-violet-800 hover:bg-violet-100">
                Manage Communities →
              </Link>

              <Link href="/sectors"
                className="p-4 rounded-xl bg-violet-50 text-violet-800 hover:bg-violet-100">
                View Sectors →
              </Link>

              <Link href="/requests"
                className="p-4 rounded-xl bg-violet-50 text-violet-800 hover:bg-violet-100">
                Resource Requests →
              </Link>

              <Link href="/ai"
                className="p-4 rounded-xl bg-violet-50 text-violet-800 hover:bg-violet-100">
                AI Recommendations →
              </Link>

            </div>

          </div>

          {/* Recent Requests */}

          <div className="bg-white rounded-2xl p-6 border border-violet-100">

            <h2 className="text-lg font-bold mb-4">
              Recent Requests
            </h2>

            {requests.length === 0 ? (
              <p className="text-gray-400 text-sm">
                No requests available.
              </p>
            ) : (

              requests.slice(0, 5).map((request) => (

                <div
                  key={request.id}
                  className="flex justify-between items-center border-b py-4"
                >

                  <div>
                    <p className="font-medium">
                      {request.community}
                    </p>

                    <p className="text-xs text-gray-500">
                      {request.resource}
                    </p>
                  </div>

                  <span className="bg-violet-50 text-violet-700 px-3 py-1 rounded-full text-xs">
                    {request.status}
                  </span>

                </div>

              ))

            )}

          </div>

        </div>

      </main>
    </div>
  );
}
