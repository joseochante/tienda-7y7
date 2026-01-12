// Funciones del carrito con LocalStorage

// Obtener carrito del LocalStorage
function obtenerCarrito() {
    return JSON.parse(localStorage.getItem('carrito')) || [];
}

// Guardar carrito en LocalStorage
function guardarCarrito(carrito) {
    localStorage.setItem('carrito', JSON.stringify(carrito));
}

// Agregar producto al carrito
function agregarAlCarrito(nombre, precio, imagen) {
    let carrito = obtenerCarrito();

    // Verificar si el producto ya existe
    const index = carrito.findIndex(item => item.nombre === nombre);

    if (index !== -1) {
        // Si existe, aumentar cantidad
        carrito[index].cantidad += 1;
    } else {
        // Si no existe, agregar nuevo
        carrito.push({
            nombre: nombre,
            precio: precio,
            imagen: imagen,
            cantidad: 1
        });
    }

    guardarCarrito(carrito);
    actualizarContadorCarrito();
    alert('Producto agregado al carrito');
}

// Eliminar producto del carrito
function eliminarDelCarrito(nombre) {
    let carrito = obtenerCarrito();
    carrito = carrito.filter(item => item.nombre !== nombre);
    guardarCarrito(carrito);
    mostrarCarrito();
}

// Cambiar cantidad de un producto
function cambiarCantidad(nombre, cambio) {
    let carrito = obtenerCarrito();
    const index = carrito.findIndex(item => item.nombre === nombre);

    if (index !== -1) {
        carrito[index].cantidad += cambio;

        // Si la cantidad es 0 o menos, eliminar
        if (carrito[index].cantidad <= 0) {
            carrito.splice(index, 1);
        }
    }

    guardarCarrito(carrito);
    mostrarCarrito();
}

// Vaciar carrito
function vaciarCarrito() {
    localStorage.removeItem('carrito');
    mostrarCarrito();
}

// Calcular total
function calcularTotal() {
    const carrito = obtenerCarrito();
    return carrito.reduce((total, item) => total + (item.precio * item.cantidad), 0);
}

// Contar items en carrito
function contarItems() {
    const carrito = obtenerCarrito();
    return carrito.reduce((total, item) => total + item.cantidad, 0);
}

// Actualizar contador en el menú
function actualizarContadorCarrito() {
    const contador = document.getElementById('contador-carrito');
    if (contador) {
        const cantidad = contarItems();
        contador.textContent = cantidad > 0 ? `(${cantidad})` : '';
    }
}

// Mostrar carrito en cart.html
function mostrarCarrito() {
    const contenedor = document.getElementById('lista-carrito');
    const totalElemento = document.getElementById('total-carrito');

    if (!contenedor) return;

    const carrito = obtenerCarrito();

    if (carrito.length === 0) {
        contenedor.innerHTML = '<p class="carrito-vacio">Tu carrito está vacío</p>';
        if (totalElemento) totalElemento.textContent = 'S/ 0.00';
        return;
    }

    let html = '';
    carrito.forEach(item => {
        html += `
            <div class="carrito-item">
                <img src="imagenes/productos/${item.imagen}" alt="${item.nombre}" class="carrito-item-imagen">
                <div class="carrito-item-info">
                    <h3>${item.nombre}</h3>
                    <p class="carrito-item-precio">S/ ${item.precio.toFixed(2)}</p>
                </div>
                <div class="carrito-item-cantidad">
                    <button onclick="cambiarCantidad('${item.nombre}', -1)">-</button>
                    <span>${item.cantidad}</span>
                    <button onclick="cambiarCantidad('${item.nombre}', 1)">+</button>
                </div>
                <p class="carrito-item-subtotal">S/ ${(item.precio * item.cantidad).toFixed(2)}</p>
                <button class="btn-eliminar" onclick="eliminarDelCarrito('${item.nombre}')">X</button>
            </div>
        `;
    });

    contenedor.innerHTML = html;

    if (totalElemento) {
        totalElemento.textContent = `S/ ${calcularTotal().toFixed(2)}`;
    }
}

// Procesar formulario de compra
function procesarCompra(event) {
    event.preventDefault();

    const carrito = obtenerCarrito();
    if (carrito.length === 0) {
        alert('Tu carrito está vacío. Agrega productos antes de continuar.');
        return;
    }

    const nombre = document.getElementById('nombre').value;
    const telefono = document.getElementById('telefono').value;
    const direccion = document.getElementById('direccion').value;
    const email = document.getElementById('email').value;

    const total = calcularTotal();

    alert(`¡Gracias por tu compra, ${nombre}!\n\nResumen:\n- Total: S/ ${total.toFixed(2)}\n- Envío a: ${direccion}\n- Te contactaremos al: ${telefono}\n- Confirmación enviada a: ${email}`);

    // Vaciar carrito después de la compra
    vaciarCarrito();
    document.getElementById('form-compra').reset();
}

// Inicializar al cargar la página
document.addEventListener('DOMContentLoaded', function() {
    actualizarContadorCarrito();
    mostrarCarrito();

    // Agregar evento al formulario si existe
    const formCompra = document.getElementById('form-compra');
    if (formCompra) {
        formCompra.addEventListener('submit', procesarCompra);
    }
});
