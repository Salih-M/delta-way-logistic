export const networkColors = {
  sea: "#70ACF5",
  road: "#E89B3C",
  air: "#FFFFFF",
};

// Illustrative connections using existing map pins.
// Replace with confirmed operational routes before publication.

export const networkRoutes = [
  // Sea freight
  {
    id: "sea-western",
    mode: "sea",
    destination: "western",
    curveOffset: 1.2,
  },
  {
    id: "sea-southern",
    mode: "sea",
    destination: "southern",
    curveOffset: 1.3,
  },
  {
    id: "sea-southeast",
    mode: "sea",
    destination: "southeast",
    curveOffset: 1.1,
  },

  // Road freight
  {
    id: "road-western",
    mode: "road",
    destination: "western",
    curveOffset: 0.35,
  },
  {
    id: "road-northern",
    mode: "road",
    destination: "northern",
    curveOffset: 0.4,
  },
  {
    id: "road-eastern",
    mode: "road",
    destination: "eastern",
    curveOffset: 0.45,
  },

  // Air freight
  {
    id: "air-atlantic",
    mode: "air",
    destination: "atlantic",
    curveOffset: 1.4,
  },
  {
    id: "air-northern",
    mode: "air",
    destination: "northern",
    curveOffset: 1.5,
  },
  {
    id: "air-eastern",
    mode: "air",
    destination: "eastern",
    curveOffset: 1.5,
  },
  {
    id: "air-southeast",
    mode: "air",
    destination: "southeast",
    curveOffset: 1.6,
  },
];
