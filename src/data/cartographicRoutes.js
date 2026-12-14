export const mapOrigin = {
  id: "turkiye",
  coordinates: [28.9784, 41.0082],
  countryId: "792",
};

export const transportationColors = {
  sea: "#70ACF5",
  road: "#E89B3C",
  air: "#FFFFFF",
};

// Illustrative routes — pending client confirmation.
// Coordinates: [longitude, latitude]

export const cartographicRoutes = [
  // SEA FREIGHT
  {
    id: "sea-rotterdam",
    mode: "sea",
    destination: "Rotterdam",
    countryId: "528",
    coordinates: [4.4777, 51.9244],
    curve: 0.25,
  },
  {
    id: "sea-alexandria",
    mode: "sea",
    destination: "Alexandria",
    countryId: "818",
    coordinates: [29.9187, 31.2001],
    curve: 0.2,
  },
  {
    id: "sea-singapore",
    mode: "sea",
    destination: "Singapore",
    countryId: "702",
    coordinates: [103.8198, 1.3521],
    curve: 0.25,
  },
  {
    id: "sea-new-york",
    mode: "sea",
    destination: "New York",
    countryId: "840",
    coordinates: [-74.035, 40.684],
    curve: 0.22,
  },

  // ROAD FREIGHT
  {
    id: "road-munich",
    mode: "road",
    destination: "Munich",
    countryId: "276",
    coordinates: [11.582, 48.1351],
    curve: 0.08,
  },
  {
    id: "road-sofia",
    mode: "road",
    destination: "Sofia",
    countryId: "100",
    coordinates: [23.3219, 42.6977],
    curve: 0.08,
  },
  {
    id: "road-tbilisi",
    mode: "road",
    destination: "Tbilisi",
    countryId: "268",
    coordinates: [44.8271, 41.7151],
    curve: 0.1,
  },
  {
    id: "road-vienna",
    mode: "road",
    destination: "Vienna",
    countryId: "040",
    coordinates: [16.3738, 48.2082],
    curve: 0.1,
  },

  // AIR FREIGHT
  {
    id: "air-london",
    mode: "air",
    destination: "London",
    countryId: "826",
    coordinates: [-0.4543, 51.47],
    curve: 0.4,
  },
  {
    id: "air-dubai",
    mode: "air",
    destination: "Dubai",
    countryId: "784",
    coordinates: [55.3657, 25.2532],
    curve: 0.4,
  },
  {
    id: "air-hong-kong",
    mode: "air",
    destination: "Hong Kong",
    countryId: "156",
    coordinates: [113.9185, 22.308],
    curve: 0.35,
  },
  {
    id: "air-new-york",
    mode: "air",
    destination: "New York",
    countryId: "840",
    coordinates: [-73.7781, 40.6413],
    curve: 0.4,
  },
];
