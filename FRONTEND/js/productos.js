async function cargarCategorias() {
    const categorias = await apiGET("/categorias");
    const select = document.getElementById("selectCategoria");

    select.innerHTML = `<option value="" disabled selected>Seleccione categoría</option>`;

    categorias.forEach(c => {
        select.innerHTML += `<option value="${c._id}">${c.nombre}</option>`;
    });
}

async function cargarProductos() {
    const productos = await apiGET("/productos");

    const tbody = document.querySelector("#tabla tbody");
    tbody.innerHTML = "";

    productos.forEach(p => {
        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${p.nombre}</td>
            <td>${p.precioUnitario}</td>
            <td>${p.stockActual}</td>
            <td>${p.idCategoria?.nombre || "Sin categoría"}</td>
            <td>
                <button onclick="eliminarProducto('${p._id}')">❌</button>
            </td>
        `;

        tbody.appendChild(tr);
    });
}

async function crearProducto() {
    const nombre = document.getElementById("nombre").value;
    const precio = parseFloat(document.getElementById("precio").value);
    const stock = parseInt(document.getElementById("stock").value);
    const idCategoria = document.getElementById("selectCategoria").value;

    if (!nombre || !precio || !stock || !idCategoria) {
        return alert("Completa todos los campos");
    }

    await apiPOST("/productos", {
        nombre,
        precioUnitario: precio,
        stockActual: stock,
        stockMinimo: 5,
        idCategoria
    });

    cargarProductos();
}

async function eliminarProducto(id) {
    await apiDELETE(`/productos/${id}`);
    cargarProductos();
}

window.onload = () => {
    cargarCategorias();
    cargarProductos();
};
