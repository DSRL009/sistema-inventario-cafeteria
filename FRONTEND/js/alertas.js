async function cargarAlertas() {
    const alertas = await apiGET("/alertas");

    const tbody = document.querySelector("#tablaAlertas tbody");
    tbody.innerHTML = "";

    alertas.forEach(a => {
        const tr = document.createElement("tr");

        tr.innerHTML = `
            <td>${a.idProducto?.nombre || "Producto eliminado"}</td>
            <td>${a.idProducto?.stockActual ?? "-"}</td>
            <td>${a.idProducto?.stockMinimo ?? "-"}</td>
            <td>${new Date(a.fechaAlerta).toLocaleDateString()}</td>
            <td>${a.estado}</td>
            <td>
                ${a.estado === "pendiente"
                    ? `
                        <button onclick="resolverAlerta('${a._id}')">Resolver</button>
                        <button onclick="reponerStock('${a._id}')">Reponer</button>
                      `
                    : "✔ Resuelta"}
            </td>
        `;

        tbody.appendChild(tr);
    });
}

async function resolverAlerta(id) {
    await apiPUT(`/alertas/${id}/resolver`);
    cargarAlertas();
}

async function reponerStock(id) {
    let cantidad = prompt("Cantidad a reponer:");

    if (!cantidad || cantidad <= 0) return;

    await apiPUT(`/alertas/${id}/reponer`, { cantidad: Number(cantidad) });

    cargarAlertas();
}

window.onload = cargarAlertas;
