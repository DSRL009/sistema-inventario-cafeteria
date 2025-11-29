async function cargarClientes() {
    const clientes = await apiGET("/clientes");

    const lista = document.getElementById("lista");
    lista.innerHTML = "";

    clientes.forEach(cli => {
        const li = document.createElement("li");
        li.textContent = `${cli.nombre} - Tel: ${cli.telefono} - ${cli.email}`;
        lista.appendChild(li);
    });
}

async function crearCliente() {
    const nombre = document.getElementById("nombre").value;
    const telefono = document.getElementById("telefono").value;
    const correo = document.getElementById("correo").value;

    if (!nombre || !telefono || !correo)
        return alert("Completa todos los campos");

    await apiPOST("/clientes", {
        nombre,
        telefono,
        email: correo
    });

    // Limpieza de inputs
    document.getElementById("nombre").value = "";
    document.getElementById("telefono").value = "";
    document.getElementById("correo").value = "";

    cargarClientes();
}

window.onload = cargarClientes;
