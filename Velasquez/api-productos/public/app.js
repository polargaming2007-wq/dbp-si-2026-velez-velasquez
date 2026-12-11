
const lista = document.getElementById('lista');
const formulario = document.getElementById('formulario');
const buscarForm = document.getElementById('buscar-form');

// Mostrar productos en pantalla
function mostrarProductos(productos) {
    lista.innerHTML = '';

    productos.forEach(p => {
        const li = document.createElement('li');

        li.textContent =
            `${p.id} - ${p.nombre} - $${p.precio} - ${p.categoria}`;

        // Botón eliminar
        const botonEliminar = document.createElement('button');
        botonEliminar.textContent = 'Eliminar';

        botonEliminar.addEventListener('click', async () => {
            const respuesta = await fetch(`/productos/${p.id}`, {
                method: 'DELETE'
            });

            if (respuesta.ok) {
                cargarProductos();
            } else {
                alert('No se pudo eliminar el producto');
            }
        });

        li.appendChild(botonEliminar);
        lista.appendChild(li);
    });
}

// GET: cargar todos los productos
async function cargarProductos() {
    const respuesta = await fetch('/productos');
    const productos = await respuesta.json();

    mostrarProductos(productos);
}

// POST: agregar producto
formulario.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nuevoProducto = {
        nombre: document.getElementById('nombre').value,
        precio: document.getElementById('precio').value,
        categoria: document.getElementById('categoria').value
    };

    const respuesta = await fetch('/productos', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(nuevoProducto)
    });

    const resultado = await respuesta.json();

    if (!respuesta.ok) {
        alert(resultado.error);
        return;
    }

    formulario.reset();
    cargarProductos();
});

// GET: buscar productos por nombre
buscarForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const nombre = document.getElementById('buscar-nombre').value.trim();

    if (!nombre) {
        alert('Escriba un nombre para buscar');
        return;
    }

    const respuesta = await fetch(
        `/buscar?nombre=${encodeURIComponent(nombre)}`
    );

    const productos = await respuesta.json();

    mostrarProductos(productos);
});

// Mostrar todos nuevamente
document.getElementById('mostrar-todos')
    .addEventListener('click', () => {
        document.getElementById('buscar-nombre').value = '';
        cargarProductos();
    });

// Cargar productos al abrir la página
cargarProductos();
