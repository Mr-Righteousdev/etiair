(function () {
  "use strict";

  const el = document.getElementById("route-map");
  if (!el || typeof L === "undefined") return;

  const hub = { name: "Addis Ababa (ADD)", lat: 8.9779, lng: 38.7993 };
  const routes = [
    { name: "Nairobi", lat: -1.2921, lng: 36.8219 },
    { name: "Cape Town", lat: -33.9249, lng: 18.4241 },
    { name: "Lagos", lat: 6.5244, lng: 3.3792 },
    { name: "Dubai", lat: 25.2532, lng: 55.3657 },
    { name: "London", lat: 51.47, lng: -0.4543 },
    { name: "Paris", lat: 49.0097, lng: 2.5479 },
  ];

  const map = L.map(el, {
    scrollWheelZoom: false,
    zoomControl: true,
  }).setView([15, 20], 3);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 18,
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  }).addTo(map);

  const hubStyle = {
    radius: 9,
    fillColor: "#0a5c30",
    color: "#ffffff",
    weight: 2,
    opacity: 1,
    fillOpacity: 1,
  };

  const destStyle = {
    radius: 6,
    fillColor: "#007a3d",
    color: "#ffffff",
    weight: 1.5,
    opacity: 1,
    fillOpacity: 0.95,
  };

  const lineStyle = {
    color: "#007a3d",
    weight: 2,
    opacity: 0.45,
    dashArray: "6 8",
  };

  const bounds = L.latLngBounds([hub.lat, hub.lng]);

  L.circleMarker([hub.lat, hub.lng], hubStyle)
    .addTo(map)
    .bindPopup("<strong>Addis Ababa (ADD)</strong><br>Main hub · Bole International");

  routes.forEach(function (dest) {
    L.circleMarker([dest.lat, dest.lng], destStyle)
      .addTo(map)
      .bindPopup("<strong>" + dest.name + "</strong>");

    L.polyline(
      [[hub.lat, hub.lng], [dest.lat, dest.lng]],
      lineStyle
    ).addTo(map);

    bounds.extend([dest.lat, dest.lng]);
  });

  map.fitBounds(bounds.pad(0.25));

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    map.dragging.disable();
  }
})();
