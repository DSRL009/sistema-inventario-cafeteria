async function cargarCategorias() {
    const categorias = await apiGET("/categorias");

    const lista = document.getElementById("lista");
    lista.innerHTML = "";

    categorias.forEach(cat => {
        const li = document.createElement("li");
        li.textContent = `${cat.nombre}`;
        lista.appendChild(li);
    });
}

async function crearCategoria() {
    const nombre = document.getElementById("nombre").value;
    if (!nombre) return alert("Ingresa un nombre");

    await apiPOST("/categorias", { nombre });
    cargarCategorias();
}

window.onload = cargarCategorias;
