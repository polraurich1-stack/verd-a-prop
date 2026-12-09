/*
  Treballa amb la variable global obj, que conté un array d'objectes amb els
  accidents carregats. No modifiquis el contingut de js/script.js.

  Després de completar una funció, crea l'esdeveniment corresponent sobre
  l'enllaç del menú. Aquesta connexió també forma part de l'exercici.

  Estat (lliurament final): els quatre exercicis (01, 02, 03 i 04) estan fets i comprovats
  amb el CSV oficial de 2025.
*/

// Ordre natural dels dies per mostrar el recompte de l'exercici 02.
const ORDRE_DIES = ["Dilluns", "Dimarts", "Dimecres", "Dijous", "Divendres", "Dissabte", "Diumenge"];

/* ---------- Funcions auxiliars ---------- */

/**
 * Comprova que hi ha dades carregades. Si no n'hi ha, mostra un avís a #resultats.
 * Retorna true si es pot continuar.
 */
function hiHaDades() {
  if (Array.isArray(obj) && obj.length > 0) {
    return true;
  }
  const resultats = document.getElementById("resultats");
  resultats.replaceChildren();
  const avis = document.createElement("p");
  avis.className = "avis";
  avis.textContent = "Primer cal carregar el fitxer CSV de 2025.";
  resultats.appendChild(avis);
  return false;
}

/** Buida #resultats, hi posa un títol i retorna l'element per afegir-hi contingut. */
function preparaResultats(titol) {
  const resultats = document.getElementById("resultats");
  resultats.replaceChildren();
  const h3 = document.createElement("h3");
  h3.className = "resultat-titol";
  h3.textContent = titol;
  resultats.appendChild(h3);
  return resultats;
}

/** Crea una xifra destacada: un número gran i un text explicatiu. */
function creaXifra(numero, text) {
  const caixa = document.createElement("div");
  caixa.className = "xifra";
  const valor = document.createElement("strong");
  valor.textContent = numero.toLocaleString("ca-ES");
  const descripcio = document.createElement("span");
  descripcio.textContent = text;
  caixa.append(valor, descripcio);
  return caixa;
}

/* ---------- Exercicis ---------- */

/** 2.1 · Mostra el nombre total de registres d'accident carregats. */
function exercici01() {
  if (!hiHaDades()) return;
  const resultats = preparaResultats("Nombre total d'accidents");
  resultats.appendChild(creaXifra(obj.length, "registres d'accident a l'any carregat"));
}

/** 2.2 · Compta els accidents de cada dia de la setmana i mostra el dia amb més. */
function exercici02() {
  if (!hiHaDades()) return;

  // 1. Recompte per dia: { Dilluns: 1234, Dimarts: 1100, ... }
  const perDia = {};
  obj.forEach((accident) => {
    perDia[accident.diaSet] = (perDia[accident.diaSet] || 0) + 1;
  });

  // 2. Cerca del dia amb el valor màxim.
  let diaMax = "";
  let totalMax = 0;
  for (const dia in perDia) {
    if (perDia[dia] > totalMax) {
      totalMax = perDia[dia];
      diaMax = dia;
    }
  }

  // 3. Resultat destacat + llista de tots els dies (de dilluns a diumenge).
  const resultats = preparaResultats("Dia de la setmana amb més accidents");
  resultats.appendChild(creaXifra(totalMax, `accidents en ${diaMax}`));

  const llista = document.createElement("ul");
  llista.className = "llista-dies";
  const dies = Object.keys(perDia).sort((a, b) => posicioDia(a) - posicioDia(b));
  dies.forEach((dia) => {
    const element = document.createElement("li");
    if (dia === diaMax) element.classList.add("destacat");
    element.textContent = `${dia}: ${perDia[dia].toLocaleString("ca-ES")} accidents`;
    llista.appendChild(element);
  });
  resultats.appendChild(llista);
}

/** Posició d'un dia a la setmana (els valors desconeguts van al final). */
function posicioDia(dia) {
  const posicio = ORDRE_DIES.indexOf(dia);
  return posicio === -1 ? ORDRE_DIES.length : posicio;
}

/**
 * Compta els accidents de cada districte.
 * Retorna un array d'objectes { nDist, nom, total } ordenat pel número de districte.
 * El districte -1 (accidents sense districte assignat) també s'hi inclou.
 */
function comptaPerDistricte() {
  const perDistricte = {};
  obj.forEach((accident) => {
    const clau = accident.nDist;
    if (!perDistricte[clau]) {
      perDistricte[clau] = {
        nDist: accident.nDist,
        nom: accident.districte || "Districte desconegut",
        total: 0
      };
    }
    perDistricte[clau].total += 1;
  });
  return Object.values(perDistricte).sort((a, b) => a.nDist - b.nDist);
}

/** 2.3 · Calcula els accidents de cada districte i en genera una llista HTML dinàmica. */
function exercici03() {
  if (!hiHaDades()) return;

  const districtes = comptaPerDistricte();
  const maxim = Math.max(...districtes.map((d) => d.total));

  const resultats = preparaResultats("Accidents per districte");

  const llista = document.createElement("ol");
  llista.className = "llista-districtes";

  districtes.forEach((districte) => {
    const element = document.createElement("li");
    if (districte.total === maxim) element.classList.add("destacat");

    const nom = document.createElement("span");
    nom.className = "districte-nom";
    nom.textContent = districte.nDist === -1
      ? `${districte.nom} (-1)`
      : `${districte.nDist}. ${districte.nom}`;

    const barra = document.createElement("span");
    barra.className = "districte-barra";
    barra.style.width = `${(districte.total / maxim) * 100}%`;

    const total = document.createElement("strong");
    total.className = "districte-total";
    total.textContent = districte.total.toLocaleString("ca-ES");

    element.append(nom, barra, total);
    llista.appendChild(element);
  });

  resultats.appendChild(llista);

  const nota = document.createElement("p");
  nota.className = "nota";
  // El valor -1 indica que no es disposa del districte; només ho expliquem si apareix.
  const hiHaDesconegut = districtes.some((d) => d.nDist === -1);
  nota.textContent = `Total: ${obj.length.toLocaleString("ca-ES")} accidents repartits en ${districtes.length} districtes` +
    (hiHaDesconegut ? " (inclòs el -1, accidents sense districte assignat)." : ".");
  resultats.appendChild(nota);
}

/** 2.4 · Mostra els accidents del districte triat al selector creat per creaFormulari(). */
function exercici04() {
  creaFormulari();

  const selector = document.getElementById("districtes");
  if (!selector) return; // No hi ha dades carregades: creaFormulari ja mostra l'avís.

  // Contenidor on es pinta el resultat, sota el formulari.
  const sortida = document.createElement("div");
  sortida.id = "resultat-districte";
  sortida.setAttribute("aria-live", "polite");
  document.getElementById("resultats").appendChild(sortida);

  selector.addEventListener("change", () => mostraDistricte(selector.value, sortida));

  // Mostrem directament el districte que surt seleccionat per defecte.
  mostraDistricte(selector.value, sortida);
}

/** Pinta el nombre d'accidents i l'hora més freqüent del districte indicat. */
function mostraDistricte(nomDistricte, sortida) {
  const accidents = obj.filter((accident) => accident.districte === nomDistricte);

  sortida.replaceChildren();
  const etiqueta = nomDistricte || "Districte desconegut";
  sortida.appendChild(creaXifra(accidents.length, `accidents a ${etiqueta}`));

  if (accidents.length === 0) return;

  // Percentatge sobre el total de la ciutat.
  const percentatge = (accidents.length / obj.length) * 100;

  // Hora amb més accidents dins del districte.
  const perHora = {};
  accidents.forEach((accident) => {
    perHora[accident.hora] = (perHora[accident.hora] || 0) + 1;
  });
  let horaMax = 0;
  for (const hora in perHora) {
    if (perHora[hora] > (perHora[horaMax] || 0)) horaMax = Number(hora);
  }

  const detalls = document.createElement("ul");
  detalls.className = "llista-dies";
  const linies = [
    `${percentatge.toLocaleString("ca-ES", { maximumFractionDigits: 1 })} % del total de la ciutat`,
    `Franja horària amb més accidents: de ${horaMax} a ${horaMax + 1} h (${perHora[horaMax].toLocaleString("ca-ES")})`
  ];
  linies.forEach((text) => {
    const li = document.createElement("li");
    li.textContent = text;
    detalls.appendChild(li);
  });
  sortida.appendChild(detalls);
}

/* ---------- Connexió del menú amb els exercicis ---------- */

document.getElementById("exer01").addEventListener("click", exercici01);
document.getElementById("exer02").addEventListener("click", exercici02);
document.getElementById("exer03").addEventListener("click", exercici03);
document.getElementById("exer04").addEventListener("click", exercici04);
