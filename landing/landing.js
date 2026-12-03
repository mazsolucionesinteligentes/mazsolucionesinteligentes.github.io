// Landing MAZ: los botones de ejemplo cambian la vista previa, y la caja manda lo escrito a WhatsApp.
// Todo con textContent / atributos fijos (nada de innerHTML).
(() => {
  "use strict";
  const WA = "5491150196418";
  const D = "";
  const IMG = "landing/img/";
  const EJ = {
    presupuestos: ["Automatización · Ferreterías, corralones", "Te piden precios por mail y la respuesta se arma sola.",
      "Lee el pedido, busca cada producto en tu lista, calcula el envío y te deja el mail listo. Vos lo revisás y tocás enviar.",
      D + "1-presupuestos-por-mail.html", "demo-1.jpg", "Desde $ 150.000 + $ 45.000/mes", "Probalo vos", "contestar los presupuestos que me piden por mail"],
    pedidos: ["Automatización · Mayoristas, distribuidoras", "El cliente dice “dale” y el pedido ya está cargado.",
      "Detecta la aprobación, anota el pedido con sus cambios y la fecha de entrega. Si el cliente pregunta algo, te avisa.",
      D + "2-pedido-aprobado.html", "demo-2.jpg", "Desde $ 150.000 + $ 45.000/mes", "Probalo vos", "cargar los pedidos que me confirman por mail"],
    banco: ["Automatización · Estudios contables, administraciones", "Pegás el extracto y queda ordenado.",
      "Clasifica cada movimiento por categoría y arma el resumen del mes. Lo corregís una vez y aprende.",
      D + "3-movimientos-bancarios.html", "demo-3.jpg", "Desde $ 150.000 + $ 45.000/mes", "Probalo vos", "ordenar los movimientos del banco"],
    gastos: ["Automatización · Oficinas, cualquier pyme", "Encontrá la plata que se va en cosas que nadie usa.",
      "Revisa tus gastos, detecta cobros repetidos, aumentos y suscripciones olvidadas, y te dice cuánto ahorrás por año.",
      D + "4-auditoria-suscripciones.html", "demo-4.jpg", "Desde $ 150.000 + $ 45.000/mes", "Probalo vos", "revisar gastos y suscripciones"],
    vigilar: ["Automatización · Comercios, licitaciones", "Alguien que mira la página por vos.",
      "Revisa la lista del mayorista o un portal todos los días y te avisa al celular solo cuando cambia algo que te importa.",
      D + "5-vigilar-web.html", "demo-5.jpg", "Desde $ 150.000 + $ 45.000/mes", "Probalo vos", "vigilar precios de una página"],
    web: ["Página web · Profesionales, comercios", "Tu página, con tu dominio, lista en una semana.",
      "Una página clara, que se ve bien en el celular y lleva a WhatsApp con un toque. Con panel, la actualizás vos.",
      "https://mazsoluciones.com.ar/demo-sg/", "sg-home.jpg", "Desde $ 170.000, pago único", "Ver un ejemplo", "tener mi página web"],
    tienda: ["Tienda online · Marcas, importadores", "Vendé online sin pagarle comisión a una plataforma.",
      "Catálogo, carrito, pedidos con seña y un panel que te dice qué pedir y cuánto ganaste.",
      "https://flimports.com.ar", "fl-home.jpg", "Desde $ 450.000, pago único", "Ver un ejemplo", "vender online con una tienda"],
  };
  const $ = (id) => document.getElementById(id);
  const tarea = $("tarea");
  let elegido = "presupuestos";

  function mostrar(clave) {
    const e = EJ[clave]; if (!e) return;
    elegido = clave;
    document.querySelectorAll(".serv").forEach((c) => c.classList.toggle("elegida", c.id === "serv-" + clave));
    if (!$("ej-tag")) { document.querySelectorAll("[data-ej]").forEach((b) => b.classList.toggle("on", b.dataset.ej === clave)); return; }
    $("ej-tag").textContent = e[0]; $("ej-titulo").textContent = e[1]; $("ej-texto").textContent = e[2];
    $("ej-link").href = e[3]; $("ej-link").textContent = e[6]; $("ej-img-link").href = e[3];
    $("ej-img").src = IMG + e[4]; $("ej-img").alt = e[1]; $("ej-precio").textContent = e[5];
    document.querySelectorAll("[data-ej]").forEach((b) => b.classList.toggle("on", b.dataset.ej === clave));
  }

  document.querySelectorAll("[data-ej]").forEach((b) => b.addEventListener("click", () => {
    mostrar(b.dataset.ej);
    if (!tarea.value.trim() || tarea.dataset.auto === "1") { tarea.value = "Quiero " + EJ[b.dataset.ej][7]; tarea.dataset.auto = "1"; }
  }));
  tarea.addEventListener("input", () => { tarea.dataset.auto = "0"; });

  $("caja").addEventListener("submit", (ev) => {
    ev.preventDefault();
    const t = tarea.value.trim().slice(0, 400) || "Quiero " + EJ[elegido][7];
    const msj = "Hola MAZ! " + t;
    window.open("https://wa.me/" + WA + "?text=" + encodeURIComponent(msj), "_blank", "noopener");
  });
})();
