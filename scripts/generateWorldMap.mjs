import fs from "node:fs";
import DottedMap from "dotted-map";

const map = new DottedMap({
  height: 60,
  grid: "diagonal",
});

// Geographic reference point in Türkiye
map.addPin({
  lat: 39.0,
  lng: 35.0,
  data: { id: "turkiye" },
});

// Illustrative connection points
const destinations = [
  { id: "western", lat: 48, lng: 5 },
  { id: "northern", lat: 60, lng: 20 },
  { id: "eastern", lat: 35, lng: 105 },
  { id: "southern", lat: 5, lng: 25 },
  { id: "atlantic", lat: 40, lng: -75 },
  { id: "southeast", lat: 1, lng: 104 },
];

destinations.forEach((destination) => {
  map.addPin({
    lat: destination.lat,
    lng: destination.lng,
    data: { id: destination.id },
  });
});

const points = map.getPoints();

const dots = points.map(({ x, y }) => ({
  x,
  y,
}));

const pins = {};

points.forEach((point) => {
  if (point.data?.id) {
    pins[point.data.id] = {
      x: point.x,
      y: point.y,
    };
  }
});

const output = {
  width: Math.max(...dots.map((point) => point.x)) + 2,
  height: Math.max(...dots.map((point) => point.y)) + 2,
  dots,
  pins,
};

fs.mkdirSync("src/data", {
  recursive: true,
});

fs.writeFileSync("src/data/worldMap.json", JSON.stringify(output));

console.log("World map generated successfully.");
