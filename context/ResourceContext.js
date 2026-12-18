"use client";

import { createContext, useContext, useState, useEffect } from "react";

const ResourceContext = createContext();

export function ResourceProvider({ children }) {
  const [communities, setCommunities] = useState([]);
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    const savedCommunities = localStorage.getItem("communities");
    const savedRequests = localStorage.getItem("requests");

    if (savedCommunities) {
      setCommunities(JSON.parse(savedCommunities));
    }

    if (savedRequests) {
      setRequests(JSON.parse(savedRequests));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "communities",
      JSON.stringify(communities)
    );
  }, [communities]);

  useEffect(() => {
    localStorage.setItem(
      "requests",
      JSON.stringify(requests)
    );
  }, [requests]);

  const addCommunity = (community) => {
    setCommunities((prev) => [
      ...prev,
      { ...community, id: Date.now() }
    ]);
  };

  const deleteCommunity = (id) => {
    setCommunities((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  const addRequest = (request) => {
    setRequests((prev) => [
      ...prev,
      { ...request, id: Date.now() }
    ]);
  };

  const updateRequest = (id, status) => {
    setRequests((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, status } : item
      )
    );
  };

  const deleteRequest = (id) => {
    setRequests((prev) =>
      prev.filter((item) => item.id !== id)
    );
  };

  return (
    <ResourceContext.Provider
      value={{
        communities,
        requests,
        addCommunity,
        deleteCommunity,
        addRequest,
        updateRequest,
        deleteRequest
      }}
    >
      {children}
    </ResourceContext.Provider>
  );
}

export function useResources() {
  return useContext(ResourceContext);
}