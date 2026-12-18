"use client";

import { useState } from "react";
import Sidebar from "../../components/Sidebar";
import { useResources } from "../../context/ResourceContext";

export default function RequestsPage() {
  const {
    communities,
    requests,
    addRequest,
    updateRequest,
    deleteRequest
  } = useResources();

  const [form, setForm] = useState({
    community: "",
    resource: "Healthcare",
    demand: "",
    available: "",
    priority: "Medium"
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

    if (!form.community || !form.demand || form.available === "") {
      setError("Please fill in all fields.");
      return;
    }

    if (
      Number(form.demand) <= 0 ||
      Number(form.available) < 0 ||
      Number(form.available) > Number(form.demand)
    ) {
      setError("Enter valid quantities. Available cannot exceed demand.");
      return;
    }

    addRequest({
      ...form,
      demand: Number(form.demand),
      available: Number(form.available),
      status: "Pending"
    });

    setForm({
      community: "",
      resource: "Healthcare",
      demand: "",
      available: "",
      priority: "Medium"
    });

    setError("");
  };

  const getStatusStyle = (status) => {
    if (status === "Approved") {
      return "bg-green-100 text-green-700";
    }

    if (status === "Rejected") {
      return "bg-red-100 text-red-700";
    }

    return "bg-yellow-100 text-yellow-700";
  };

  return (
    <div className="min-h-screen md:pl-64">

      <Sidebar />

      <main className="p-5 md:p-8">

        <div className="mb-8">
          <p className="text-sm text-violet-600">
            EquiResource / Requests
          </p>

          <h1 className="text-3xl font-bold mt-2">
            Resource Requests
          </h1>

          <p className="text-gray-500 mt-2">
            Manage community resource requirements and allocation.
          </p>
        </div>

        {/* Request Form */}

        <div className="bg-white border border-violet-100 rounded-2xl p-6 mb-8">

          <h2 className="text-xl font-bold mb-5">
            Submit New Request
          </h2>

          <form onSubmit={handleSubmit}>

            <div className="grid gap-5 md:grid-cols-2">

              <div>
                <label className="block text-sm font-medium mb-2">
                  Select Community
                </label>

                <select
                  name="community"
                  value={form.community}
                  onChange={handleChange}
                  className="w-full border rounded-xl p-3"
                  required
                >
                  <option value="">Choose Community</option>

                  {communities.map((community) => (
                    <option
                      key={community.id}
                      value={community.name}
                    >
                      {community.name}
                    </option>
                  ))}
                </select>

                {communities.length === 0 && (
                  <p className="text-xs text-red-500 mt-2">
                    Please register a community first.
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Resource Sector
                </label>

                <select
                  name="resource"
                  value={form.resource}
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

              <div>
                <label className="block text-sm font-medium mb-2">
                  Required Quantity
                </label>

                <input
                  type="number"
                  name="demand"
                  value={form.demand}
                  onChange={handleChange}
                  min="1"
                  placeholder="Enter required quantity"
                  className="w-full border rounded-xl p-3"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Available Quantity
                </label>

                <input
                  type="number"
                  name="available"
                  value={form.available}
                  onChange={handleChange}
                  min="0"
                  placeholder="Enter available quantity"
                  className="w-full border rounded-xl p-3"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">
                  Priority
                </label>

                <select
                  name="priority"
                  value={form.priority}
                  onChange={handleChange}
                  className="w-full border rounded-xl p-3"
                >
                  <option>Low</option>
                  <option>Medium</option>
                  <option>High</option>
                  <option>Critical</option>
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
              disabled={communities.length === 0}
              className="mt-6 bg-violet-700 text-white px-6 py-3 rounded-xl hover:bg-violet-800 disabled:opacity-50"
            >
              + Submit Request
            </button>

          </form>
        </div>

        {/* Requests Table */}

        <div className="bg-white border border-violet-100 rounded-2xl p-6">

          <h2 className="text-xl font-bold mb-5">
            All Resource Requests
          </h2>

          {requests.length === 0 ? (
            <p className="text-center text-gray-500 py-8">
              No resource requests available.
            </p>
          ) : (

            <div className="overflow-x-auto">

              <table className="w-full min-w-[800px] text-left">

                <thead>
                  <tr className="border-b text-gray-500 text-sm">
                    <th className="p-3">Community</th>
                    <th className="p-3">Resource</th>
                    <th className="p-3">Demand</th>
                    <th className="p-3">Available</th>
                    <th className="p-3">Priority</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {requests.map((request) => (

                    <tr key={request.id} className="border-b">

                      <td className="p-3 font-medium">
                        {request.community}
                      </td>

                      <td className="p-3">
                        {request.resource}
                      </td>

                      <td className="p-3">
                        {request.demand}
                      </td>

                      <td className="p-3">
                        {request.available}
                      </td>

                      <td className="p-3">
                        {request.priority}
                      </td>

                      <td className="p-3">
                        <span className={`px-3 py-1 rounded-full text-xs ${getStatusStyle(request.status)}`}>
                          {request.status}
                        </span>
                      </td>

                      <td className="p-3">
                        <div className="flex gap-2">

                          {request.status === "Pending" && (
                            <>
                              <button
                                onClick={() => updateRequest(request.id, "Approved")}
                                className="text-green-700 text-sm"
                              >
                                Approve
                              </button>

                              <button
                                onClick={() => updateRequest(request.id, "Rejected")}
                                className="text-orange-600 text-sm"
                              >
                                Reject
                              </button>
                            </>
                          )}

                          <button
                            onClick={() => deleteRequest(request.id)}
                            className="text-red-600 text-sm"
                          >
                            Delete
                          </button>

                        </div>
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