// Base de datos limpia 
let mascotas = JSON.parse(localStorage.getItem('mascotas')) || [];

// Función para cambiar de vista
function cambiarVista(vistaId) {
    document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));
    document.getElementById(vistaId).classList.add('active');
    if(vistaId === 'home') {
        renderizarMascotas(mascotas);
    }
}

// Filtro combinado (por texto y por especie seleccionada)
function filtrarAvanzado() {
    const texto = document.getElementById('inputBuscar').value.toLowerCase();
    const especieSeleccionada = document.getElementById('filtroEspecie').value;

    const resultados = mascotas.filter(m => {
        const coincideTexto = m.nombre.toLowerCase().includes(texto) || 
                             m.descripcion.toLowerCase().includes(texto) || 
                             m.zona.toLowerCase().includes(texto);
                             
        const coincideEspecie = especieSeleccionada === "" || m.especie === especieSeleccionada;

        return coincideTexto && coincideEspecie;
    });

    renderizarMascotas(resultados);
}

function filtrarTexto() {
    filtrarAvanzado();
}

// Renderizar tarjetas en pantalla
function renderizarMascotas(listaAImprimir) {
    const contenedor = document.getElementById('contenedorMascotas');
    contenedor.innerHTML = '';

    if (listaAImprimir.length === 0) {
        contenedor.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: #666; padding: 2rem;">No hay mascotas publicadas todavía.</p>`;
        return;
    }

    listaAImprimir.forEach((mascota) => {
        const esPerdido = mascota.tipo === 'perdido';
        const badgeClass = esPerdido ? 'perdido' : 'encontrado';
        const badgeText = esPerdido ? 'SE BUSCA' : 'ENCONTRADO';

        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${mascota.foto}" alt="${mascota.nombre}" class="card-img" onerror="this.src='https://via.placeholder.com/300?text=Sin+Imagen'">
            <div class="card-body">
                <span class="badge ${badgeClass}">${badgeText}</span>
                <h3 class="card-title">${mascota.nombre}</h3>
                <p class="card-text"><strong>Detalles:</strong> ${mascota.descripcion}</p>
                <p class="card-text"><strong>Zona:</strong> ${mascota.zona}</p>
                <a href="https://wa.me/${mascota.contacto.replace(/[^0-9]/g, '')}" target="_blank" class="btn" style="display:block; text-align:center; font-size:0.85rem; padding: 0.5rem; margin-top: 0.5rem;">Contactar 💬</a>
            </div>
        `;
        contenedor.appendChild(card);
    });
}

// Guardar nueva mascota desde el formulario
function guardarMascota(event) {
    event.preventDefault();

    const nuevaMascota = {
        tipo: document.getElementById('tipoReporte').value,
        especie: document.getElementById('especieMascota').value,
        nombre: document.getElementById('nombreMascota').value,
        descripcion: document.getElementById('descripcionMascota').value,
        zona: document.getElementById('zonaMascota').value,
        foto: document.getElementById('fotoMascota').value,
        contacto: document.getElementById('contactoMascota').value
    };

    mascotas.unshift(nuevaMascota); // Agrega el nuevo reporte al inicio de la lista
    localStorage.setItem('mascotas', JSON.stringify(mascotas)); // Guarda en la memoria del navegador

    document.getElementById('formMascota').reset(); // Limpia el formulario
    cambiarVista('home'); // Vuelve a la pantalla principal
}

// Cargar las mascotas al abrir la página por primera vez
renderizarMascotas(mascotas);