/*
  Part 4 · Verd a prop · Pàgina Mapa i cercador.
  - Mapa MapLibre (sense claus d'accés) amb tots els espais.
  - Filtres per tipus, districte i nom.
  - Cercador de proximitat: ubicació del navegador o barri triat.
*/

const MAX_LLISTA = 25; // espais que es mostren a la llista

// Estat de la pàgina.
let mapa = null;
let origen = null; // { lat, lon, text } quan l'usuari ha indicat on és
let marcadorOrigen = null;

/* ---------- Preparació dels selectors ---------- */

/** Omple el selector de districtes. */
function ompleDistrictes() {
  const selector = document.getElementById("districte");
  llistaDistrictes().forEach(({ d, nom }) => {
    const opcio = document.createElement("option");
    opcio.value = d;
    opcio.textContent = `${d}. ${nom}`;
    selector.appendChild(opcio);
  });
}

/**
 * Calcula el centre aproximat de cada barri (mitjana de les coordenades dels seus espais)
 * i omple el selector de barris, agrupats per districte.
 */
const centresBarris = {};
function ompleBarris() {
  const acumulat = {};
  ESPAIS.forEach((espai) => {
    if (!espai.barri) return;
    if (!acumulat[espai.barri]) {
      acumulat[espai.barri] = { lat: 0, lon: 0, n: 0, d: espai.d, districte: espai.districte };
    }
    acumulat[espai.barri].lat += espai.lat;
    acumulat[espai.barri].lon += espai.lon;
    acumulat[espai.barri].n += 1;
  });

  const selector = document.getElementById("barri");
  llistaDistrictes().forEach(({ d, nom }) => {
    const grup = document.createElement("optgroup");
    grup.label = nom;
    Object.keys(acumulat)
      .filter((barri) => acumulat[barri].d === d)
      .sort((a, b) => a.localeCompare(b, "ca"))
      .forEach((barri) => {
        const dades = acumulat[barri];
        centresBarris[barri] = { lat: dades.lat / dades.n, lon: dades.lon / dades.n };
        const opcio = document.createElement("option");
        opcio.value = barri;
        opcio.textContent = barri;
        grup.appendChild(opcio);
      });
    selector.appendChild(grup);
  });
}

/* ---------- Filtres ---------- */

/** Retorna els espais que compleixen els filtres actuals, ordenats per distància si hi ha origen. */
function espaisFiltrats() {
  const tipusActius = [...document.querySelectorAll('input[name="tipus"]:checked')].map((c) => c.value);
  const districte = Number(document.getElementById("districte").value);
  const text = document.getElementById("cerca").value.trim().toLowerCase();

  const resultat = ESPAIS.filter((espai) =>
    tipusActius.includes(espai.tipus) &&
    (districte === 0 || espai.d === districte) &&
    (text === "" || espai.nom.toLowerCase().includes(text) || espai.barri.toLowerCase().includes(text))
  ).map((espai) => ({
    ...espai,
    distancia: origen ? distanciaKm(origen.lat, origen.lon, espai.lat, espai.lon) : null
  }));

  if (origen) {
    resultat.sort((a, b) => a.distancia - b.distancia);
  } else {
    resultat.sort((a, b) => a.d - b.d || a.nom.localeCompare(b.nom, "ca"));
  }
  return resultat;
}

/* ---------- Llista de resultats ---------- */

function pintaLlista(espais) {
  const llista = document.getElementById("llista");
  llista.replaceChildren();

  const resum = document.getElementById("resum-llista");
  const total = espais.length.toLocaleString("ca-ES");
  if (espais.length === 0) {
    resum.textContent = "Cap espai compleix els filtres.";
    return;
  }
  resum.textContent = origen
    ? `${total} espais. Els ${Math.min(MAX_LLISTA, espais.length)} més propers ${origen.text}:`
    : `${total} espais. Indica on ets per ordenar-los per distància.`;

  espais.slice(0, MAX_LLISTA).forEach((espai) => {
    const element = document.createElement("li");
    element.className = `espai ${espai.tipus}`;

    const nom = document.createElement("button");
    nom.type = "button";
    nom.className = "espai-nom";
    nom.textContent = espai.nom;
    nom.addEventListener("click", () => enfocaEspai(espai));

    const info = document.createElement("p");
    info.className = "espai-info";
    info.textContent = `${TIPUS[espai.tipus].nom} · ${espai.barri} (${espai.districte})`;

    element.append(nom, info);

    if (espai.distancia !== null) {
      const distancia = document.createElement("span");
      distancia.className = "espai-distancia";
      distancia.textContent = formataDistancia(espai.distancia);
      element.appendChild(distancia);
    }
    llista.appendChild(element);
  });
}

/* ---------- Mapa ---------- */

/** Converteix els espais en GeoJSON per al mapa. */
function aGeoJSON(espais) {
  return {
    type: "FeatureCollection",
    features: espais.map((espai, i) => ({
      type: "Feature",
      id: i,
      geometry: { type: "Point", coordinates: [espai.lon, espai.lat] },
      properties: {
        nom: espai.nom,
        tipus: espai.tipus,
        adreca: espai.adreca,
        barri: espai.barri,
        districte: espai.districte,
        horari: espai.horari || ""
      }
    }))
  };
}

/** Text HTML segur de la fitxa emergent (s'escapen els caràcters especials). */
function fitxaHTML(p) {
  const escapa = (text) => String(text)
    .replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
  let html = `<strong>${escapa(p.nom)}</strong><br><em>${escapa(TIPUS[p.tipus].nom)}</em>`;
  if (p.adreca) html += `<br>${escapa(p.adreca)}`;
  html += `<br>${escapa(p.barri)} · ${escapa(p.districte)}`;
  if (p.horari) html += `<br><small><b>Horari:</b> ${escapa(p.horari)}</small>`;
  return html;
}

function inicialitzaMapa() {
  if (typeof maplibregl === "undefined") {
    document.getElementById("mapa").innerHTML =
      '<p class="estat">No s\'ha pogut carregar el mapa (cal connexió a Internet). El cercador i la llista funcionen igualment.</p>';
    return;
  }

  mapa = new maplibregl.Map({
    container: "mapa",
    style: "https://tiles.openfreemap.org/styles/positron",
    center: [2.165, 41.395],
    zoom: 11.5
  });
  mapa.addControl(new maplibregl.NavigationControl(), "top-right");

  mapa.on("load", () => {
    mapa.addSource("espais", { type: "geojson", data: aGeoJSON(espaisFiltrats()) });
    mapa.addLayer({
      id: "espais",
      type: "circle",
      source: "espais",
      paint: {
        "circle-radius": ["interpolate", ["linear"], ["zoom"], 11, 3.5, 16, 8],
        "circle-color": [
          "match", ["get", "tipus"],
          "parc", TIPUS["parc"].color,
          "refugi-interior", TIPUS["refugi-interior"].color,
          TIPUS["refugi-exterior"].color
        ],
        "circle-stroke-width": 1,
        "circle-stroke-color": "#ffffff"
      }
    });

    mapa.on("click", "espais", (event) => {
      const punt = event.features[0];
      new maplibregl.Popup({ maxWidth: "280px" })
        .setLngLat(punt.geometry.coordinates)
        .setHTML(fitxaHTML(punt.properties))
        .addTo(mapa);
    });
    mapa.on("mouseenter", "espais", () => { mapa.getCanvas().style.cursor = "pointer"; });
    mapa.on("mouseleave", "espais", () => { mapa.getCanvas().style.cursor = ""; });
  });
}

/** Centra el mapa en un espai i n'obre la fitxa. */
function enfocaEspai(espai) {
  if (!mapa) return;
  mapa.flyTo({ center: [espai.lon, espai.lat], zoom: 16 });
  new maplibregl.Popup({ maxWidth: "280px" })
    .setLngLat([espai.lon, espai.lat])
    .setHTML(fitxaHTML(espai))
    .addTo(mapa);
  document.getElementById("mapa").scrollIntoView({ behavior: "smooth", block: "center" });
}

/* ---------- Actualització general ---------- */

function actualitza() {
  const espais = espaisFiltrats();
  pintaLlista(espais);
  if (mapa && mapa.getSource("espais")) {
    mapa.getSource("espais").setData(aGeoJSON(espais));
  }
}

/** Desa el punt d'origen, el marca al mapa i reordena la llista. */
function estableixOrigen(lat, lon, text) {
  origen = { lat, lon, text };
  if (mapa) {
    if (marcadorOrigen) marcadorOrigen.remove();
    marcadorOrigen = new maplibregl.Marker({ color: "#1d2a22" }).setLngLat([lon, lat]).addTo(mapa);
    mapa.flyTo({ center: [lon, lat], zoom: 14.5 });
  }
  actualitza();
}

/* ---------- Esdeveniments ---------- */

document.getElementById("boto-ubicacio").addEventListener("click", () => {
  const estat = document.getElementById("estat-ubicacio");
  if (!("geolocation" in navigator)) {
    estat.textContent = "El teu navegador no permet la geolocalització. Tria el barri.";
    return;
  }
  estat.textContent = "Cercant la teva ubicació...";
  navigator.geolocation.getCurrentPosition(
    (posicio) => {
      const { latitude, longitude } = posicio.coords;
      // Si la ubicació és lluny de Barcelona, avisem: les distàncies no tindran gaire sentit.
      const lluny = distanciaKm(latitude, longitude, 41.39, 2.165) > 15;
      estat.textContent = lluny
        ? "Sembla que no ets a Barcelona. Les distàncies es calculen igualment."
        : "Ubicació trobada.";
      document.getElementById("barri").value = "";
      estableixOrigen(latitude, longitude, "a la teva ubicació");
    },
    () => {
      estat.textContent = "No s'ha pogut obtenir la ubicació. Tria el barri a la llista.";
    },
    { enableHighAccuracy: true, timeout: 10000 }
  );
});

document.getElementById("barri").addEventListener("change", (event) => {
  const barri = event.target.value;
  document.getElementById("estat-ubicacio").textContent = "";
  if (barri === "") {
    origen = null;
    if (marcadorOrigen) marcadorOrigen.remove();
    actualitza();
    return;
  }
  const centre = centresBarris[barri];
  estableixOrigen(centre.lat, centre.lon, `al centre de ${barri}`);
});

document.querySelectorAll('input[name="tipus"]').forEach((casella) => {
  casella.addEventListener("change", actualitza);
});
document.getElementById("districte").addEventListener("change", actualitza);
document.getElementById("cerca").addEventListener("input", actualitza);
document.getElementById("filtres").addEventListener("submit", (event) => event.preventDefault());

/* ---------- Inici ---------- */

ompleDistrictes();
ompleBarris();
inicialitzaMapa();
actualitza();
