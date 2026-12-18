export const initialCommunities = [
  {
    id: 1,
    name: "Green Valley",
    population: 2400,
    location: "North Zone",
    accessibility: "Medium",
    need: "Healthcare"
  },
  {
    id: 2,
    name: "Sunrise Nagar",
    population: 1800,
    location: "East Zone",
    accessibility: "Low",
    need: "Water Supply"
  },
  {
    id: 3,
    name: "Lake View",
    population: 3200,
    location: "Central Zone",
    accessibility: "High",
    need: "Education"
  }
];

export const initialRequests = [
  {
    id: 1,
    community: "Green Valley",
    resource: "Medical Supplies",
    demand: 80,
    available: 25,
    priority: "High",
    status: "Pending"
  },
  {
    id: 2,
    community: "Sunrise Nagar",
    resource: "Clean Water",
    demand: 100,
    available: 35,
    priority: "High",
    status: "Approved"
  }
];

export const sectors = [
  "Healthcare",
  "Education",
  "Water Supply",
  "Transportation",
  "Energy",
  "Emergency Relief"
];