let map;
let userMarker;

// Bangalore bounds (restrict map)
const bangaloreBounds = [
  [12.8340, 77.4600], // South-West
  [13.1390, 77.7500]  // North-East
];

// Default center (Bangalore)
const DEFAULT_LOCATION = [12.9716, 77.5946];

function initMap() {

  // Initialize map with bounds restriction
  map = L.map('map', {
    maxBounds: bangaloreBounds,
    maxBoundsViscosity: 1.0
  }).setView(DEFAULT_LOCATION, 13);

  // Add OpenStreetMap tiles
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: "© OpenStreetMap contributors"
  }).addTo(map);

  // Load user location
  getUserLocation();
}

// 📍 Get user location
function getUserLocation() {

  if (!navigator.geolocation) {
    console.warn("Geolocation not supported");
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;

      setUserMarker(lat, lon);
    },
    (error) => {
      console.error("Error getting location:", error.message);

      // fallback to Bangalore center
      setUserMarker(DEFAULT_LOCATION[0], DEFAULT_LOCATION[1]);
    },
    {
      enableHighAccuracy: true,
      timeout: 10000
    }
  );
}

// 📌 Set or update user marker
function setUserMarker(lat, lon) {

  // Remove old marker if exists
  if (userMarker) {
    map.removeLayer(userMarker);
  }

  userMarker = L.marker([lat, lon])
    .addTo(map)
    .bindPopup("📍 You are here")
    .openPopup();

  map.setView([lat, lon], 15);
}

// 🚀 Initialize map
initMap();