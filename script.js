// Función para agregar una nueva fila de estambre
function agregarEstambre() {
    const contenedor = document.getElementById('listaEstambres');
    const nuevaFila = document.createElement('div');
    nuevaFila.className = 'estambre-row';
    nuevaFila.innerHTML = `
        <div class="full-mobile">
            <label>Color / Tipo</label>
            <input type="text" class="est-nombre" placeholder="Ej: Hilaza rosa">
        </div>
        <div>
            <label>Precio ($)</label>
            <input type="number" class="est-precio" placeholder="0" min="0" step="any">
        </div>
        <div>
            <label>Gramos Totales</label>
            <input type="number" class="est-total-g" placeholder="100" min="1" step="any">
        </div>
        <div>
            <label>Gramos Usados</label>
            <input type="number" class="est-usados-g" placeholder="0" min="0" step="any">
        </div>
        <button type="button" class="btn btn-remove" onclick="eliminarFila(this)" title="Eliminar">✕</button>
    `;
    contenedor.appendChild(nuevaFila);
}

// Función para eliminar una fila de estambre
function eliminarFila(boton) {
    const filas = document.querySelectorAll('.estambre-row');
    if (filas.length > 1) {
        boton.parentElement.remove();
    } else {
        // Si es la única fila, solo la limpiamos
        const inputs = boton.parentElement.querySelectorAll('input');
        inputs.forEach(input => input.value = '');
    }
}

// Función para formatear números a moneda
function formatoMoneda(cantidad) {
    return '$' + cantidad.toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
}

// Función principal de cálculo
function calcularTodo() {
    // 1. Nombre
    const nombre = document.getElementById('nombreProyecto').value.trim();
    document.getElementById('resNombre').textContent = nombre || 'Proyecto sin nombre';

    // 2. Calcular Estambres
    let totalEstambres = 0;
    const filas = document.querySelectorAll('.estambre-row');
    filas.forEach(fila => {
        const precio = parseFloat(fila.querySelector('.est-precio').value) || 0;
        const totalGramos = parseFloat(fila.querySelector('.est-total-g').value) || 0;
        const gramosUsados = parseFloat(fila.querySelector('.est-usados-g').value) || 0;

        if (totalGramos > 0 && precio > 0 && gramosUsados > 0) {
            const costoPorGramo = precio / totalGramos;
            totalEstambres += costoPorGramo * gramosUsados;
        }
    });

    // 3. Calcular Extras
    const relleno = parseFloat(document.getElementById('relleno').value) || 0;
    const ojos = parseFloat(document.getElementById('ojos').value) || 0;
    const accesorios = parseFloat(document.getElementById('accesorios').value) || 0;
    const empaque = parseFloat(document.getElementById('empaque').value) || 0;
    const totalExtras = relleno + ojos + accesorios + empaque;

    // 4. Calcular Mano de Obra
    const horas = parseFloat(document.getElementById('horas').value) || 0;
    const pagoHora = parseFloat(document.getElementById('pagoHora').value) || 0;
    const totalManoObra = horas * pagoHora;

    // 5. Gastos Indirectos
    const indirectos = parseFloat(document.getElementById('indirectos').value) || 0;

    // 6. Costo Base
    const costoBase = totalEstambres + totalExtras + totalManoObra + indirectos;

    // 7. Ganancia y Precio Final
    const porcentajeGanancia = parseFloat(document.getElementById('gananciaPorcentaje').value) || 0;
    const ganancia = costoBase * (porcentajeGanancia / 100);
    const precioFinal = costoBase + ganancia;

    // Mostrar resultados en pantalla
    document.getElementById('resEstambres').textContent = formatoMoneda(totalEstambres);
    document.getElementById('resExtras').textContent = formatoMoneda(totalExtras);
    document.getElementById('resManoObra').textContent = formatoMoneda(totalManoObra);
    document.getElementById('resIndirectos').textContent = formatoMoneda(indirectos);
    document.getElementById('resCostoBase').textContent = formatoMoneda(costoBase);
    document.getElementById('resGanancia').textContent = formatoMoneda(ganancia);
    document.getElementById('resPrecioFinal').textContent = formatoMoneda(precioFinal);

    // En celular, hacer scroll suave hacia el resumen
    if (window.innerWidth < 768) {
        document.getElementById('resPrecioFinal').scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

// Limpiar todos los campos
function limpiarFormulario() {
    if (!confirm('¿Estás segura de que quieres borrar todos los datos?')) return;
    
    document.querySelectorAll('input').forEach(input => {
        if (input.id === 'gananciaPorcentaje') {
            input.value = '30';
        } else {
            input.value = '';
        }
    });

    // Dejar solo una fila de estambre
    const contenedor = document.getElementById('listaEstambres');
    while (contenedor.children.length > 1) {
        contenedor.removeChild(contenedor.lastChild);
    }

    // Resetear textos del resumen
    document.getElementById('resNombre').textContent = 'Proyecto sin nombre';
    document.getElementById('resEstambres').textContent = '$0.00';
    document.getElementById('resExtras').textContent = '$0.00';
    document.getElementById('resManoObra').textContent = '$0.00';
    document.getElementById('resIndirectos').textContent = '$0.00';
    document.getElementById('resCostoBase').textContent = '$0.00';
    document.getElementById('resGanancia').textContent = '$0.00';
    document.getElementById('resPrecioFinal').textContent = '$0.00';
}
