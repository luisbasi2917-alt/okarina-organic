let carrito = [];

const panel = document.getElementById("panel-carrito");
const lista = document.getElementById("lista-carrito");
const contador = document.getElementById("contador");
const totalTexto = document.getElementById("total");

// Abrir y cerrar el panel
document.getElementById("abrir-carrito").onclick = function () {
  panel.classList.add("abierto");
};
document.getElementById("cerrar-carrito").onclick = function () {
  panel.classList.remove("abierto");
};

// Botones "Agregar al carrito"
const botones = document.querySelectorAll(".producto .btn");
botones.forEach(function (boton) {
  boton.onclick = function () {
    const tarjeta = boton.parentElement;
    const nombre = tarjeta.dataset.nombre;
    const precio = Number(tarjeta.dataset.precio);

    if (precio === 0) {
      alert("Este producto aún no tiene precio. Escríbenos por WhatsApp para consultarlo.");
      return;
    }

    const existente = carrito.find(function (p) {
      return p.nombre === nombre;
    });

    if (existente) {
      existente.cantidad++;
    } else {
      carrito.push({ nombre: nombre, precio: precio, cantidad: 1 });
    }

    mostrarCarrito();
  };
});

// Subir o bajar la cantidad
function cambiarCantidad(posicion, cambio) {
  carrito[posicion].cantidad += cambio;
  if (carrito[posicion].cantidad <= 0) {
    carrito.splice(posicion, 1);
  }
  mostrarCarrito();
}

// Dibujar el carrito
function mostrarCarrito() {
  lista.innerHTML = "";
  let total = 0;
  let cantidadTotal = 0;

  if (carrito.length === 0) {
    lista.innerHTML = "<p>Tu carrito está vacío.</p>";
  }

  carrito.forEach(function (p, i) {
    total += p.precio * p.cantidad;
    cantidadTotal += p.cantidad;

    lista.innerHTML +=
      '<div class="item-carrito">' +
      "<strong>" + p.nombre + "</strong><br>" +
      '<button onclick="cambiarCantidad(' + i + ', -1)">−</button> ' +
      p.cantidad +
      ' <button onclick="cambiarCantidad(' + i + ', 1)">+</button> ' +
      " · RD$ " + (p.precio * p.cantidad) +
      "</div>";
  });

  contador.textContent = cantidadTotal;
  totalTexto.textContent = "RD$ " + total;
}

mostrarCarrito();

// Pedido por WhatsApp
const NUMERO_WHATSAPP = "18099990159";

document.getElementById("btn-whatsapp").onclick = function () {
  if (carrito.length === 0) {
    alert("Tu carrito está vacío. Agrega algún producto primero.");
    return;
  }

  const nombre = document.getElementById("nombre-cliente").value.trim();
  const zona = document.getElementById("zona-cliente").value.trim();
  const pago = document.getElementById("pago-cliente").value;

  if (nombre === "" || zona === "" || pago === "") {
    alert("Por favor escribe tu nombre, tu zona y elige la forma de pago.");
    return;
  }

  let mensaje = "Hola Okarina Organic, quiero hacer este pedido:\n\n";
  let total = 0;

  carrito.forEach(function (p) {
    const subtotal = p.precio * p.cantidad;
    total += subtotal;
    mensaje += "• " + p.nombre + " x" + p.cantidad + " = RD$ " + subtotal + "\n";
  });

  mensaje += "\nTotal: RD$ " + total;
  mensaje += "\n\nNombre: " + nombre;
  mensaje += "\nZona: " + zona;
  mensaje += "\nForma de pago: " + pago;

  const enlace = "https://wa.me/" + NUMERO_WHATSAPP + "?text=" + encodeURIComponent(mensaje);
  window.open(enlace, "_blank");
};

// Buscador de productos
const buscador = document.getElementById("buscador");
const sinResultados = document.getElementById("sin-resultados");

buscador.oninput = function () {
  const texto = buscador.value.toLowerCase().trim();
  const tarjetas = document.querySelectorAll(".producto");
  let visibles = 0;

  tarjetas.forEach(function (tarjeta) {
    const nombre = tarjeta.dataset.nombre.toLowerCase();
    const descripcion = tarjeta.querySelector(".descripcion").textContent.toLowerCase();

    if (nombre.includes(texto) || descripcion.includes(texto)) {
      tarjeta.style.display = "";
      visibles++;
    } else {
      tarjeta.style.display = "none";
    }
  });

  sinResultados.style.display = visibles === 0 ? "block" : "none";
};

// Animaciones al bajar
const elementos = document.querySelectorAll(".producto, .opinion, .beneficio, #nosotros");

elementos.forEach(function (el) {
  el.classList.add("revelar");
});

const observador = new IntersectionObserver(function (entradas) {
  entradas.forEach(function (entrada) {
    if (entrada.isIntersecting) {
      entrada.target.classList.add("visible");
      observador.unobserve(entrada.target);
    }
  });
}, { threshold: 0.15 });

elementos.forEach(function (el) {
  observador.observe(el);
});

// Ventana de detalles del producto
const modal = document.getElementById("modal");
let tarjetaActual = null;

function cerrarModal() {
  modal.classList.remove("abierto");
}

document.querySelectorAll(".producto img, .producto h3").forEach(function (el) {
  el.style.cursor = "pointer";
  el.onclick = function () {
    const tarjeta = el.parentElement;
    tarjetaActual = tarjeta;

    document.getElementById("modal-img").src = tarjeta.querySelector("img").src;
    document.getElementById("modal-nombre").textContent = tarjeta.dataset.nombre;
    document.getElementById("modal-descripcion").textContent = tarjeta.querySelector(".descripcion").textContent;
    document.getElementById("modal-precio").textContent = tarjeta.querySelector(".precio").textContent;

    const uso = document.getElementById("modal-uso");
    if (tarjeta.dataset.uso) {
      uso.textContent = "Modo de uso: " + tarjeta.dataset.uso;
      uso.style.display = "block";
    } else {
      uso.style.display = "none";
    }

    modal.classList.add("abierto");
  };
});

document.getElementById("cerrar-modal").onclick = cerrarModal;

modal.onclick = function (e) {
  if (e.target === modal) {
    cerrarModal();
  }
};

document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    cerrarModal();
  }
});

document.getElementById("modal-agregar").onclick = function () {
  if (tarjetaActual) {
    tarjetaActual.querySelector(".btn").click();
  }
  cerrarModal();
};