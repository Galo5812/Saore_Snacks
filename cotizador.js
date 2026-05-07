// ===== Costos INTERNOS del paquete Personalizado (ocultos al usuario) =====
const PERSONALIZADO_COSTOS = {
  BASE: 3000,             // MXN
  CUOTA_POR_HORA: 200,    // MXN por hora
  DECORACION_BASICA: 300, // MXN
  DECORACION_TEMATICA: 1000 // MXN
};

// ===== Catálogo de snacks con categorías =====
const categorias = {
  "Dulces clásicos": [
    { nombre: "Gomitas", precio: 15, img: "" },
    { nombre: "Mazapán", precio: 10, img: "" },
    { nombre: "Paleta", precio: 8, img: "" },
    { nombre: "Malvaviscos", precio: 12, img: "" }
  ],
  "Chocolates y cremas": [
    { nombre: "Chocolate", precio: 20, img: "" },
    { nombre: "Bubulubu", precio: 18, img: "" },
    { nombre: "Chocolate líquido", precio: 20, img: "" },
    { nombre: "Cajeta", precio: 18, img: "" },
    { nombre: "Crema de cacahuate", precio: 15, img: "" }
  ],
  "Botanas saladas": [
    { nombre: "Papas fritas", precio: 25, img: "" },
    { nombre: "Palomitas", precio: 20, img: "" },
    { nombre: "Cacahuates", precio: 18, img: "" },
    { nombre: "Doritos", precio: 22, img: "" },
    { nombre: "Takis", precio: 22, img: "" },
    { nombre: "Queso derretido", precio: 15, img: "" }
  ],
  "Frutas frescas": [
    { nombre: "Fresas", precio: 30, img: "" },
    { nombre: "Uvas", precio: 28, img: "" },
    { nombre: "Mango", precio: 35, img: "" },
    { nombre: "Sandía", precio: 25, img: "" },
    { nombre: "Piña", precio: 28, img: "" }
  ],
  "Snacks saludables": [
    { nombre: "Barritas de avena", precio: 30, img: "" },
    { nombre: "Frutos secos", precio: 35, img: "" },
    { nombre: "Chips de plátano", precio: 25, img: "" },
    { nombre: "Galletas veganas", precio: 40, img: "" }
  ],
  "Extras y toppings": [
    { nombre: "Chamoy líquido", precio: 10, img: "" },
    { nombre: "Nieve artesanal", precio: 35, img: "" }
  ]
};

// Array plano (para búsqueda)
const snacks = Object.values(categorias).flat();

// ===== Estado =====
let seleccionados = [];
let paqueteActual = {
  clave: "basico",
  nombre: "🎉 Fiesta Básica — $2,500 (Máx. 10 snacks)",
  precio: 2500,               // base del paquete
  duracion: "3 horas",
  extras: "Decoración sencilla",
  max: 10,
  // personalizados
  horas: 0,
  decoSiNo: "no",
  decoTipo: "",
  tema: ""
};

// ===== Referencias =====
const snacksLista = document.getElementById("snacks-lista");
const barra = document.getElementById("barra-snacks");
const invitadosInput = document.getElementById("invitados");
const totalSpan = document.getElementById("total");
const paqueteBase = document.getElementById("paqueteBase");
const contadorSnacks = document.getElementById("contadorSnacks");

// Personalizado refs (visibles)
const panelPersonalizado = document.getElementById("panelPersonalizado");
const pHoras = document.getElementById("pHoras");
const pMaxSnacks = document.getElementById("pMaxSnacks");
const pDecoSiNo = document.getElementById("pDecoSiNo");
const bloqueDecoracion = document.getElementById("bloqueDecoracion");
const pDecoTipo = document.getElementById("pDecoTipo");
const bloqueTema = document.getElementById("bloqueTema");
const pTema = document.getElementById("pTema");

// ===== Render catálogo (acordeón sin Bootstrap) =====
function renderCatalogo() {
  snacksLista.innerHTML = "";
  let index = 0;

  for (const [categoria, items] of Object.entries(categorias)) {
    const panelId = "cat-panel-" + index;

    const wrapper = document.createElement("div");
    wrapper.className = "card border-0 mb-2 shadow-sm";

    wrapper.innerHTML = `
      <div class="card-header p-0">
        <button 
          class="btn btn-block text-left font-weight-bold text-white category-btn"
          type="button"
          data-target="${panelId}"
          style="background: linear-gradient(45deg,#ff4081,#ff9100); padding:12px 16px;"
        >
          📌 ${categoria}
        </button>
      </div>

      <div id="${panelId}" class="cat-panel" style="display: ${index===0?"block":"none"};">
        <div class="card-body">
          <div class="row">
            ${items.map(snack => `
              <div class="col-lg-4 col-md-6 col-sm-12 mb-3">
                <div class="card snack-card h-100" data-nombre="${snack.nombre}" style="cursor:pointer;transition:transform .2s;">
                  <img src="${snack.img || 'https://via.placeholder.com/320x120?text=Snack'}" 
                       alt="${snack.nombre}" 
                       style="width:100%;height:120px;object-fit:cover;border-radius:6px 6px 0 0;"
                       onerror="this.src='https://via.placeholder.com/320x120?text=Snack'">
                  <div class="card-body text-center">
                    <h6 class="mb-1">${snack.nombre}</h6>
                    <small class="text-muted d-block mb-2">$${snack.precio} por persona</small>
                    <button class="btn btn-sm btn-primary">Añadir</button>
                  </div>
                </div>
              </div>
            `).join("")}
          </div>
        </div>
      </div>
    `;

    snacksLista.appendChild(wrapper);
    index++;
  }
}
renderCatalogo();

// Delegación: toggle de categorías + añadir snack
snacksLista.addEventListener("click", (e) => {
  // Toggle de categoría (sin Bootstrap)
  const toggleBtn = e.target.closest(".category-btn");
  if (toggleBtn) {
    const targetId = toggleBtn.getAttribute("data-target");
    const panel = document.getElementById(targetId);
    if (!panel) return;

    // Comportamiento tipo acordeón: cierra los demás
    document.querySelectorAll("#snacks-lista .cat-panel").forEach(p => {
      if (p !== panel) p.style.display = "none";
    });
    // Alterna el actual
    panel.style.display = (panel.style.display === "none" || !panel.style.display) ? "block" : "none";
    return;
  }

  // Añadir snack
  const addBtn = e.target.closest(".snack-card .btn-primary");
  if (!addBtn) return;
  const card = e.target.closest(".snack-card");
  const nombre = card?.dataset?.nombre;
  const snack = snacks.find(s => s.nombre === nombre);
  if (snack) addSnack(snack);
});

// ===== Paquetes / Personalizado =====
function actualizarResumenPaquete() {
  const opt = paqueteBase.options[paqueteBase.selectedIndex];
  const clave = opt.value;

  if (clave === "personalizado") {
    panelPersonalizado.style.display = "block";

    const horas = parseInt(pHoras.value || "0");
    const maxSnacks = parseInt(pMaxSnacks.value || "1");
    const decoSiNo = pDecoSiNo.value || "";
    const decoTipo = pDecoTipo.value || "";
    const tema = (pTema.value || "").trim();

    paqueteActual = {
      clave,
      nombre: "✨ Personalizado",
      precio: PERSONALIZADO_COSTOS.BASE,
      duracion: `${horas || 0} horas`,
      extras: (decoSiNo === "si")
        ? (decoTipo === "basica"
            ? `Decoración básica`
            : (decoTipo === "tematica"
                ? `Decoración temática${tema ? ` (${tema})` : ""}` 
                : "Decoración (elige tipo)"))
        : (decoSiNo === "no" ? "Sin decoración" : "Decoración: selecciona Sí/No"),
      max: maxSnacks,
      horas,
      decoSiNo,
      decoTipo,
      tema
    };
  } else {
    panelPersonalizado.style.display = "none";
    paqueteActual = {
      clave,
      nombre: opt.text,
      precio: parseInt(opt.dataset.precio),
      duracion: opt.dataset.duracion,
      extras: opt.dataset.extras,
      max: parseInt(opt.dataset.max),
      horas: 0,
      decoSiNo: "no",
      decoTipo: "",
      tema: ""
    };
  }

  document.getElementById("nombrePaquete").innerText = paqueteActual.nombre;
  document.getElementById("duracionPaquete").innerText = paqueteActual.duracion;
  document.getElementById("extrasPaquete").innerText = paqueteActual.extras;
  document.getElementById("maxSnacks").innerText = paqueteActual.max;
  renderBarra();
}
paqueteBase.addEventListener("change", actualizarResumenPaquete);

// Mostrar/ocultar bloques de decoración
pDecoSiNo.addEventListener("change", () => {
  bloqueDecoracion.style.display = pDecoSiNo.value === "si" ? "block" : "none";
  actualizarResumenPaquete();
});
pDecoTipo.addEventListener("change", () => {
  bloqueTema.style.display = pDecoTipo.value === "tematica" ? "block" : "none";
  actualizarResumenPaquete();
});

// Cambios en inputs visibles
[pHoras, pMaxSnacks, pTema].forEach(inp => inp.addEventListener("input", actualizarResumenPaquete));

// ===== Barra / Total =====
function renderBarra() {
  barra.innerHTML = "";
  const invitados = parseInt(invitadosInput.value) || 0;

  let total = paqueteActual.precio;

  // snacks
  seleccionados.forEach((snack, i) => {
    const subtotal = snack.precio * invitados;
    total += subtotal;
    const row = document.createElement("div");
    row.className = "snack-item";
    row.innerHTML = `
      <span>${snack.nombre} ($${snack.precio} x ${invitados})</span>
      <div>
        <b>$${subtotal}</b>
        <button aria-label="Eliminar" data-index="${i}">❌</button>
      </div>`;
    barra.appendChild(row);
  });

  if (paqueteActual.clave === "personalizado" && paqueteActual.horas > 0) {
    total += paqueteActual.horas * PERSONALIZADO_COSTOS.CUOTA_POR_HORA;
  }

  if (paqueteActual.clave === "personalizado" && paqueteActual.decoSiNo === "si") {
    if (paqueteActual.decoTipo === "basica") total += PERSONALIZADO_COSTOS.DECORACION_BASICA;
    if (paqueteActual.decoTipo === "tematica") total += PERSONALIZADO_COSTOS.DECORACION_TEMATICA;
  }

  if (seleccionados.length === 0) {
    barra.innerHTML = `<p class="text-muted">Selecciona snacks para verlos aquí</p>`;
  }

  totalSpan.innerText = total;

  const faltan = paqueteActual.max - seleccionados.length;
  let txt = `(${seleccionados.length}/${paqueteActual.max} seleccionados`;
  if (paqueteActual.clave === "personalizado") {
    if (faltan > 0) txt += ` • faltan ${faltan})`;
    else if (faltan < 0) txt += ` • sobran ${Math.abs(faltan)})`;
    else txt += ` • completo ✅)`;
  } else {
    txt += `)`;
  }
  if (contadorSnacks) contadorSnacks.textContent = txt;
}

// eliminar snack (delegación)
barra.addEventListener("click", (e) => {
  const btn = e.target.closest("button[data-index]");
  if (!btn) return;
  const i = parseInt(btn.dataset.index);
  seleccionados.splice(i, 1);
  renderBarra();
});

function addSnack(snack) {
  const limite = paqueteActual.max;
  if (seleccionados.length >= limite) {
    alert(`Límite de snacks alcanzado: ${limite}.`);
    return;
  }
  seleccionados.push(snack);
  renderBarra();
}

invitadosInput.addEventListener("input", renderBarra);

// ===== WhatsApp (validaciones mínimas) =====
document.getElementById("btnWhatsApp").addEventListener("click", () => {
  if (!invitadosInput.value || parseInt(invitadosInput.value) < 1) {
    alert("Indica la cantidad de invitados.");
    return;
  }

  if (paqueteActual.clave === "personalizado") {
    if (!pHoras.value || !pMaxSnacks.value || !pDecoSiNo.value) {
      alert("Completa horas, límite de snacks y si deseas decoración (Sí/No).");
      return;
    }
    if (pDecoSiNo.value === "si") {
      if (!pDecoTipo.value) { alert("Selecciona el tipo de decoración."); return; }
      if (pDecoTipo.value === "tematica" && !pTema.value.trim()) {
        alert("Indica la temática de la decoración.");
        return;
      }
    }
    if (seleccionados.length !== paqueteActual.max) {
      alert(`Debes elegir exactamente ${paqueteActual.max} snacks (actualmente: ${seleccionados.length}).`);
      return;
    }
  }

  const invitados = parseInt(invitadosInput.value) || 0;

  let mensaje = `¡Hola! Quiero cotizar mi evento con Sa’Ore:\n\n`;
  mensaje += `🎁 Paquete: ${paqueteActual.nombre}\n`;
  mensaje += `⏱ Duración: ${paqueteActual.duracion}\n`;
  mensaje += `🎀 ${paqueteActual.extras}\n`;
  if (paqueteActual.clave === "personalizado") {
    mensaje += `🕒 Horas: ${paqueteActual.horas}\n`;
  }
  mensaje += `🍬 Snacks (${seleccionados.length}/${paqueteActual.max}):\n`;
  if (seleccionados.length === 0) mensaje += `- (ninguno)\n`;
  seleccionados.forEach(s => { mensaje += `- ${s.nombre}: $${s.precio} x persona\n`; });
  mensaje += `\n👥 Invitados: ${invitados}\n`;
  mensaje += `💰 Total estimado: $${totalSpan.innerText} MXN`;

  const numero = "2224817055"; // <-- tu número con LADA
  window.open(`https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`, "_blank");
});

// ===== Init =====
function initResumen() {
  document.getElementById("nombrePaquete").innerText = paqueteActual.nombre;
  document.getElementById("duracionPaquete").innerText = paqueteActual.duracion;
  document.getElementById("extrasPaquete").innerText = paqueteActual.extras;
  document.getElementById("maxSnacks").innerText = paqueteActual.max;
  contadorSnacks.textContent = `(${seleccionados.length}/${paqueteActual.max} seleccionados)`;
}
initResumen();
renderBarra();
