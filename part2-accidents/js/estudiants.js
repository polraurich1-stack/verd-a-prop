/*
  Treballa amb la variable global obj, que conté un array d'objectes amb els
  accidents carregats. No modifiquis el contingut de js/script.js.

  Després de completar una funció, crea l'esdeveniment corresponent sobre
  l'enllaç del menú. Aquesta connexió també forma part de l'exercici.

  Estat (lliurament 2): exercicis 01 i 02 fets; 03 i 04 pendents.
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

function exercici03() {
  // PENDENT: Calcula els accidents de cada districte i genera'n una llista HTML.
}

function exercici04() {
  creaFormulari();
  // PENDENT: Afegeix un eventListener al selector creat per mostrar els accidents del districte triat.
}

/* ---------- Connexió del menú amb els exercicis ---------- */

document.getElementById("exer01").addEventListener("click", exercici01);
document.getElementById("exer02").addEventListener("click", exercici02);
