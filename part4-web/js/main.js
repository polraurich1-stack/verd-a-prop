/*
  Part 4 · Verd a prop · Interactivitat comuna a totes les pàgines.
  Menú desplegable en pantalles petites (comú a totes les pàgines).
*/

/** Obre i tanca el menú de navegació en mòbil i actualitza l'atribut aria-expanded. */
function inicialitzaMenu() {
  const boto = document.querySelector(".menu-boto");
  const menu = document.getElementById("menu");
  if (!boto || !menu) return;

  boto.addEventListener("click", () => {
    const obert = menu.classList.toggle("obert");
    boto.setAttribute("aria-expanded", obert ? "true" : "false");
  });
}

inicialitzaMenu();
