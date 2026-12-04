/*
  Part 4 · Verd a prop · Funcions comunes a les pàgines amb dades.
  Les dades són a la constant ESPAIS (dades/espais.js).
*/

// Noms i colors de cada tipus d'espai (els mateixos colors al mapa, a la llista i als gràfics).
const TIPUS = {
  "parc": { nom: "Parc o jardí", color: "#2f6b47" },
  "refugi-interior": { nom: "Refugi climàtic interior", color: "#c8602a" },
  "refugi-exterior": { nom: "Refugi climàtic exterior", color: "#2a7fa8" }
};

/**
 * Distància en km entre dos punts (fórmula del haversine).
 * Té en compte la curvatura de la Terra; per a distàncies dins de la ciutat és molt precisa.
 */
function distanciaKm(lat1, lon1, lat2, lon2) {
  const R = 6371; // radi de la Terra en km
  const aRadiants = (graus) => (graus * Math.PI) / 180;
  const dLat = aRadiants(lat2 - lat1);
  const dLon = aRadiants(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(aRadiants(lat1)) * Math.cos(aRadiants(lat2)) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(a));
}

/** Escriu una distància de manera llegible: «350 m» o «1,2 km». */
function formataDistancia(km) {
  if (km < 1) {
    return `${Math.round(km * 100) * 10} m`;
  }
  return `${km.toLocaleString("ca-ES", { maximumFractionDigits: 1 })} km`;
}

/** Llista de districtes {d, nom} sense repeticions, ordenada pel número. */
function llistaDistrictes() {
  const districtes = new Map();
  ESPAIS.forEach((espai) => districtes.set(espai.d, espai.districte));
  return [...districtes.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([d, nom]) => ({ d, nom }));
}
