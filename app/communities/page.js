"use client";

import { useState } from "react";
import Sidebar from "../../components/Sidebar";
import { useResources } from "../../context/ResourceContext";

export default function CommunitiesPage() {
  const { communities, addCommunity, deleteCommunity } =
    useResources();

  const [form, setForm] = useState({
    name: "",
    population: "",
    location: "",
    accessibility: "Medium",
    need: "Healthcare"
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.population || !form.location.trim()) {
      setError("Please fill in all required fields.");
      return;
    }

    if (Number(form.population) <= 0) {
      setError("Population must be greater than zero.");
      return;
    }

    addCommunity({
      ...form,
      population: Number(form.population)
    });

    setForm({
      name: "",
      population: "",
      location: "",
      accessibility: "Medium",
      need: "Healthcare"
    });

    setError("");
  };

  return (
    <div className="min-h-screen md:pl-64">
      <Sidebar />

      <main className="p-5 md:p-8">

        <div className="mb-8">
          <p className="text-sm text-violet-600">
            EquiResource / Communities
          </p>

          <h1 className="text-3xl font-bold mt-2">
            Communities
          </h1>

          <p className="text-gray-500 mt-2">
            Register and manage communities based on their needs.
          </p>
        </div>

        {/* Registration Form */}

        <div className="bg-white border border-violet-100 rounded-2xl p-6 mb-8">

          <h2 className="text-xl font-bold mb-5">
            Register New Community
          </h2>

          <form onSubmit={handleSubmit}>

            <div className="grid gap-5 md:grid-cols-2">

              <div>
                <label className="block text-sm font-medium mb-2">
                  Community Name *
                </label>

                <input
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Enter community name"
                  className="w-full border rounded-xl p-3 outline-violet-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Population *
                </label>

                <input
                  type="number"
                  name="population"
                  value={form.population}
                  onChange={handleChange}
                  placeholder="Enter population"
                  min="1"
                  className="w-full border rounded-xl p-3 outline-violet-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Location *
                </label>

                <input
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="Enter location"
                  className="w-full border rounded-xl p-3 outline-violet-500"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Accessibility
                </label>

                <select
                  name="accessibility"
                  value={form.accessibility}
                  onChange={handleChange}
                  className="w-full border rounded-xl p-3"
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Primary Need
                </label>

                <select
                  name="need"
                  value={form.need}
                  onChange={handleChange}
                  className="w-full border rounded-xl p-3"
                >
                  <option>Healthcare</option>
                  <option>Education</option>
                  <option>Water Supply</option>
                  <option>Transportation</option>
                  <option>Energy</option>
                  <option>Emergency Relief</option>
                </select>
              </div>

            </div>

            {error && (
              <p className="text-red-600 text-sm mt-4">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="mt-6 bg-violet-700 text-white px-6 py-3 rounded-xl hover:bg-violet-800"
            >
              + Add Community
            </button>

          </form>
        </div>

        {/* Community List */}

        <div className="bg-white border border-violet-100 rounded-2xl p-6">

          <div className="flex justify-between items-center mb-5">
            <h2 className="text-xl font-bold">
              Registered Communities
            </h2>

            <span className="bg-violet-100 text-violet-800 px-3 py-1 rounded-full text-sm">
              {communities.length} Communities
            </span>
          </div>

          {communities.length === 0 ? (
            <p className="text-gray-500 py-8 text-center">
              No communities registered yet. Add your first community above.
            </p>
          ) : (

            <div className="overflow-x-auto">

              <table className="w-full text-left min-w-[650px]">

                <thead>
                  <tr className="border-b text-gray-500 text-sm">
                    <th className="p-3">Community</th>
                    <th className="p-3">Population</th>
                    <th className="p-3">Location</th>
                    <th className="p-3">Accessibility</th>
                    <th className="p-3">Primary Need</th>
                    <th className="p-3">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {communities.map((community) => (

                    <tr key={community.id} className="border-b">

                      <td className="p-3 font-medium">
                        {community.name}
                      </td>

                      <td className="p-3">
                        {community.population}
                      </td>

                      <td className="p-3">
                        {community.location}
                      </td>

                      <td className="p-3">
                        {community.accessibility}
                      </td>

                      <td className="p-3">
                        {community.need}
                      </td>

                      <td className="p-3">
                        <button
                          onClick={() => deleteCommunity(community.id)}
                          className="text-red-600 hover:text-red-800"
                        >
                          Delete
                        </button>
                      </td>

                    </tr>

                  ))}
                </tbody>

              </table>

            </div>

          )}

        </div>

      </main>
    </div>
  );
}