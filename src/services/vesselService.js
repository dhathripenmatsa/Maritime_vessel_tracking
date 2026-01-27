import api from "./api";

// TEMP mock data (use backend later)
export const getVessels = async () => {
  return [
    {
      id: 1,
      name: "Evergreen",
      type: "Cargo",
      status: "Sailing",
      lat: 13.08,
      lng: 80.27,
    },
    {
      id: 2,
      name: "Ocean Queen",
      type: "Tanker",
      status: "Anchored",
      lat: 18.94,
      lng: 72.83,
    },
  ];
};

export const subscribeVessel = async (id) => {
  console.log("Subscribed to vessel", id);
};
