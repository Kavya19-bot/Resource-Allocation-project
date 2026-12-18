"use client";

import Sidebar from "../../components/Sidebar";
import { sectors } from "../../data/initialData";

const sectorDetails = [
  {
    name: "Healthcare",
    icon: "🏥",
    description: "Medical facilities, medicines, hospitals and healthcare services.",
    priority: "High"
  },
  {
    name: "Education",
    icon: "📚",
    description: "Schools, learning materials, teachers and educational facilities.",
    priority: "High"
  },
  {
    name: "Water Supply",
    icon: "💧",
    description: "Clean drinking water, pipelines and sanitation facilities.",
    priority: "Critical"
  },
  {
    name: "Transportation",
    icon: "🚌",
    description: "Public transport, roads and connectivity.",
    priority: "Medium"
  },
  {
    name: "Energy",
    icon: "⚡",
    description: "Electricity, renewable energy and power infrastructure.",
    priority: "Medium"
  },
  {
    name: "Emergency Relief",
    icon: "🚨",
    description: "Emergency supplies, disaster support and essential services.",
    priority: "Critical"
  }
];

export default function SectorsPage() {
  return (
    <div className="min-h-screen md:pl-64">
      <Sidebar />

      <main className="p-5 md:p-8">

        <div className="mb-8">
          <p className="text-sm text-violet-600">
            EquiResource / Sectors
          </p>

          <h1 className="text-3xl font-bold mt-2">
            Resource Sectors
          </h1>

          <p className="text-gray-500 mt-2">
            Explore the major public resource allocation sectors.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">

          {sectorDetails.map((sector) => (

            <div
              key={sector.name}
              className="bg-white border border-violet-100 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
            >

              <div className="text-4xl mb-4">
                {sector.icon}
              </div>

              <h2 className="text-xl font-bold">
                {sector.name}
              </h2>

              <p className="text-gray-500 text-sm mt-3 min-h-12">
                {sector.description}
              </p>

              <div className="mt-5 flex justify-between items-center">

                <span className="text-sm text-gray-500">
                  Priority
                </span>

                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  sector.priority === "Critical"
                    ? "bg-red-100 text-red-700"
                    : sector.priority === "High"
                    ? "bg-orange-100 text-orange-700"
                    : "bg-blue-100 text-blue-700"
                }`}>
                  {sector.priority}
                </span>

              </div>

            </div>

          ))}

        </div>

      </main>
    </div>
  );
}