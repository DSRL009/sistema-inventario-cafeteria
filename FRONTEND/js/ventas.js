// carrito temporal
console.log("ventas.js cargado correctamente");

let carrito = [];

// ===============================
// CARGAR CLIENTES EN EL SELECT
// ===============================
async function cargarClientes() {
    const clientes = await apiGET("/clientes");

    const select = document.getElementById("selectCliente");
    select.innerHTML = "<option value=''>-- Seleccionar --</option>";

    clientes.forEach(c => {
        const opt = document.createElement("option");
        opt.value = c._id;
        opt.textContent = c.nombre;
        select.appendChild(opt);
    });
}

// ===============================
// CARGAR PRODUCTOS EN EL SELECT
// ===============================
async function cargarProductos() {
    const productos = await apiGET("/productos");

    const select = document.getElementById("selectProducto");
    select.innerHTML = "<option value=''>-- Seleccionar --</option>";

    productos.forEach(p => {
        const opt = document.createElement("option");
        opt.value = p._id;
        opt.textContent = `${p.nombre} (Stock: ${p.stockActual})`;
        opt.setAttribute("data-precio", p.precioUnitario);
        select.appendChild(opt);
    });

    // evento para autollenar precio cuando se elige un producto
    select.onchange = () => {
        const precio = select.selectedOptions[0]?.getAttribute("data-precio");
        document.getElementById("precio").value = precio || "";
    };
}

// ===============================
// AGREGAR AL CARRITO (CORREGIDO)
// ===============================
function agregarAlCarrito() {
    const select = document.getElementById("selectProducto");
    const idProducto = select.value;

    // Extraer nombre del producto (sin Stock)
    const nombreProducto = select.selectedOptions[0].textContent.split(" (Stock")[0];

    const cantidad = parseInt(document.getElementById("cantidad").value);
    const precio = parseFloat(document.getElementById("precio").value);

    if (!idProducto) return alert("Selecciona un producto válido");
    if (!cantidad || cantidad <= 0) return alert("Cantidad inválida");

    carrito.push({
        idProducto,
        nombreProducto,
        cantidad,
        precioUnitario: precio  // nombre correcto que tu backend espera
    });

    mostrarCarrito();
}

// ===============================
// MOSTRAR CARRITO (CORREGIDO)
// ===============================
function mostrarCarrito() {
    const tbody = document.querySelector("#tablaCarrito tbody");
    tbody.innerHTML = "";

    carrito.forEach((item, index) => {
        const totalItem = item.precioUnitario * item.cantidad;

        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${item.nombreProducto}</td>
            <td>${item.cantidad}</td>
            <td>${item.precioUnitario}</td>
            <td>${totalItem}</td>
            <td><button onclick="eliminarItem(${index})">❌</button></td>
        `;

        tbody.appendChild(tr);
    });
}

function eliminarItem(i) {
    carrito.splice(i, 1);
    mostrarCarrito();
}

// ===============================
// CREAR VENTA FINAL (CORREGIDO)
// ===============================
async function crearVenta() {
    const cliente = document.getElementById("selectCliente").value;

    if (!cliente) return alert("Selecciona un cliente");
    if (carrito.length === 0) return alert("Carrito vacío");

    const fecha = new Date().toISOString();

    const total = carrito.reduce((sum, i) => sum + (i.precioUnitario * i.cantidad), 0);

    const venta = {
        idCliente: cliente,
        fecha,
        montoTotal: total,
        tipoPago: "efectivo",
        idEmpleado: null,
        detalles: carrito.map(i => ({
            idProducto: i.idProducto,
            cantidad: i.cantidad,
            precioUnitario: i.precioUnitario
        }))
    };

    await apiPOST("/ventas", venta);

    carrito = [];
    mostrarCarrito();
    cargarVentas();
}

// ===============================
// CARGAR LAS VENTAS EXISTENTES
// ===============================
async function cargarVentas() {
    const ventas = await apiGET("/ventas");

    const tbody = document.querySelector("#tablaVentas tbody");
    tbody.innerHTML = "";

    ventas.forEach(v => {
        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${v.idCliente?.nombre || "Cliente eliminado"}</td>
            <td>${new Date(v.fecha).toLocaleDateString()}</td>
            <td>${v.montoTotal}</td>
            <td><a href="boleta.html?id=${v._id}" target="_blank">📄 Ver</a></td>
            <td><button onclick="eliminarVenta('${v._id}')">❌</button></td>
        `;

        tbody.appendChild(tr);
    });
}

// ===============================
// ELIMINAR VENTA
// ===============================
async function eliminarVenta(id) {
    await apiDELETE(`/ventas/${id}`);
    cargarVentas();
}

// ===============================
// EJECUTAR TODO AL CARGAR LA PÁGINA
// ===============================
window.onload = () => {
    cargarClientes();
    cargarProductos();
    cargarVentas();
};
