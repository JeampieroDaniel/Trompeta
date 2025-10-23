// SCROLL SUAVE
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// ANIMACIÓN SCROLL
const elementos = document.querySelectorAll('.contenido h2, .contenido p, .boquilla-card');
function mostrarElementos() {
  const alturaVentana = window.innerHeight;
  elementos.forEach(el => {
    const distancia = el.getBoundingClientRect().top;
    if (distancia < alturaVentana - 100) {
      el.classList.add('visible');
    }
  });
}
window.addEventListener('scroll', mostrarElementos);

// MODAL BOQUILLA
const modal = document.getElementById("modalBoquilla");
const modalNombre = document.getElementById("modalNombre");
const modalInfo = document.getElementById("modalInfo");
const precioDolares = document.getElementById("precioDolares");
const precioSoles = document.getElementById("precioSoles");
const precioEuros = document.getElementById("precioEuros");
const spanCerrar = document.getElementsByClassName("close")[0];

document.querySelectorAll('.boquilla-card').forEach(card => {
  card.addEventListener('click', () => {
    modal.style.display = "block";
    modalNombre.textContent = card.dataset.nombre;
    modalInfo.textContent = card.dataset.info;
    precioDolares.textContent = card.dataset.precioDolares;
    precioSoles.textContent = card.dataset.precioSoles;
    precioEuros.textContent = card.dataset.precioEuros;
  });
});

spanCerrar.onclick = function() { modal.style.display = "none"; }
window.onclick = function(event) {
  if (event.target == modal) { modal.style.display = "none"; }
}