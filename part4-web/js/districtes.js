/*
  Part 4 · Verd a prop · Pàgina Districtes.
  Indicador per districte: recompte d'espais de cada tipus, generat dinàmicament.
*/

/** Retorna un array amb un objecte per districte: { d, nom, parc, refugi-interior, refugi-exterior, total }. */
function comptaPerDistricte() {
  const perDistricte = {};
  ESPAIS.forEach((espai) => {
    if (!perDistricte[espai.d]) {
      perDistricte[espai.d] = { d: espai.d, nom: espai.districte, "parc": 0, "refugi-interior": 0, "refugi-exterior": 0, total: 0 };
    }
    perDistricte[espai.d][espai.tipus] += 1;
    perDistricte[espai.d].total += 1;
  });
  return Object.values(perDistricte);
}

/** Xifres resum de tota la ciutat. */
function pintaXifres() {
  const comptador = { "parc": 0, "refugi-interior": 0, "refugi-exterior": 0 };
  ESPAIS.forEach((espai) => { comptador[espai.tipus] += 1; });

  const xifres = [
    [ESPAIS.length, "espais en total"],
    [comptador["parc"], "parcs i jardins"],
    [comptador["refugi-interior"] + comptador["refugi-exterior"], "refugis climàtics"]
  ];
  const contenidor = document.getElementById("xifres");
  xifres.forEach(([numero, text]) => {
    const caixa = document.createElement("div");
    caixa.className = "xifra";
    const valor = document.createElement("strong");
    valor.textContent = numero.toLocaleString("ca-ES");
    const descripcio = document.createElement("span");
    descripcio.textContent = text;
    caixa.append(valor, descripcio);
    contenidor.appendChild(caixa);
  });
}

/** Gràfic de barres apilades fet amb elements HTML (una fila per districte). */
function pintaGrafic() {
  const ordre = document.getElementById("ordre").value;
  const districtes = comptaPerDistricte();
  const valor = (dist) => {
    if (ordre === "refugis") return dist["refugi-interior"] + dist["refugi-exterior"];
    return dist[ordre];
  };
  districtes.sort((a, b) => (ordre === "d" ? a.d - b.d : valor(b) - valor(a)));

  const maxim = Math.max(...districtes.map((dist) => dist.total));
  const grafic = document.getElementById("grafic");
  grafic.replaceChildren();

  districtes.forEach((dist) => {
    const fila = document.createElement("li");

    const nom = document.createElement("span");
    nom.className = "grafic-nom";
    nom.textContent = `${dist.d}. ${dist.nom}`;

    const barra = document.createElement("span");
    barra.className = "grafic-barra";
    barra.style.width = `${(dist.total / maxim) * 100}%`;
    ["parc", "refugi-interior", "refugi-exterior"].forEach((tipus) => {
      if (dist[tipus] === 0) return;
      const tros = document.createElement("span");
      tros.className = `tros ${tipus}`;
      tros.style.flexGrow = dist[tipus];
      tros.title = `${TIPUS[tipus].nom}: ${dist[tipus]}`;
      barra.appendChild(tros);
    });

    const detall = document.createElement("span");
    detall.className = "grafic-detall";
    const refugis = dist["refugi-interior"] + dist["refugi-exterior"];
    detall.textContent = `${dist.total} · ${dist["parc"]} parcs, ${refugis} refugis`;

    fila.append(nom, barra, detall);
    grafic.appendChild(fila);
  });
}

document.getElementById("ordre").addEventListener("change", pintaGrafic);

pintaXifres();
pintaGrafic();
document.getElementById("nota-dades").textContent =
  `Font: Open Data BCN (parcs i jardins i xarxa de refugis climàtics), dades descarregades el ${new Date(DATA_DESCARREGA).toLocaleDateString("ca-ES")}.`;
