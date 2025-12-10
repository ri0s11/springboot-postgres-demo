let alumnos = [];        // lista completa
let filteredData = [];   // lista filtrada (para búsqueda)
let currentPage = 1;     // página actual
let rowsPerPage = 10;    // alumnos por página


// Cargar datos al iniciar la página
document.addEventListener("DOMContentLoaded", () => {
    cargarAlumnos();
    configurarBuscador();
});


// Llamada al backend
function cargarAlumnos() {
    fetch("/api/alumnos")
        .then(response => response.json())
        .then(data => {
            alumnos = data;
            filteredData = alumnos;  // al inicio no hay filtro
            currentPage = 1;
            renderTabla();
            renderPaginacion();
        })
        .catch(error => console.error("Error al cargar alumnos:", error));
}


// Buscar alumnos por nombre e id
function configurarBuscador() {
    const input = document.getElementById("searchInput");

    input.addEventListener("input", () => {
        const texto = input.value.toLowerCase();

        filteredData = alumnos.filter(a => {
            const nombre = a.nombre.toLowerCase();
            const id = String(a.id);
           return nombre.includes(texto) || id.includes(texto);
        });

        currentPage = 1;  // reinicia paginación
        renderTabla();
        renderPaginacion();
    });
}


// Renderizar tabla
function renderTabla() {
    const tbody = document.getElementById("tablaAlumnos");
    tbody.innerHTML = "";  // limpia anterior

    // calcular índices
    const start = (currentPage - 1) * rowsPerPage;
    const end = start + rowsPerPage;

    // obtener alumnos de la página actual
    const paginaDatos = filteredData.slice(start, end);

    // crear filas
    paginaDatos.forEach(alumno => {
        const fila = document.createElement("tr");

        fila.innerHTML = `
            <td>${alumno.id}</td>
            <td>${alumno.nombre}</td>
            <td>
                <button class="btn btn-sm btn-primary" onclick="editarAlumno(${alumno.id})">Editar</button>
                <button class="btn btn-sm btn-info" onclick="verDetalle(${alumno.id})">Ver</button>
                <button class="btn btn-sm btn-danger" onclick="eliminarAlumno(${alumno.id})">Eliminar</button>
            </td>
        `;


        tbody.appendChild(fila);
    });
}

// Renderizar paginación
function renderPaginacion() {
    const pagination = document.getElementById("pagination");
    pagination.innerHTML = "";  // limpia botones

    const totalPages = Math.ceil(filteredData.length / rowsPerPage);

    // Si no hay alumnos, no mostrar paginación
    if (totalPages === 0) return;

    // Crear botones del 1 al totalPages
    for (let i = 1; i <= totalPages; i++) {
        const li = document.createElement("li");
        li.classList.add("page-item");
        if (i === currentPage) li.classList.add("active");

        const btn = document.createElement("button");
        btn.classList.add("page-link");
        btn.textContent = i;

        btn.addEventListener("click", () => {
            currentPage = i;
            renderTabla();
            renderPaginacion();
        });

        li.appendChild(btn);
        pagination.appendChild(li);
    }
}

function verDetalle(id) {
    window.location.href = `alumno-detalle.html?id=${id}`;
}

function editarAlumno(id) {
    window.location.href = `alumno-form.html?id=${id}`;
}

function eliminarAlumno(id) {
    if (!confirm("¿Seguro que deseas eliminar este alumno?")) return;

    fetch(`/api/alumnos/${id}`, {
        method: "DELETE"
    })
    .then(resp => {
        if (!resp.ok) throw new Error("Error eliminando alumno");
        cargarAlumnos(); // recargar tabla
    })
    .catch(err => console.error("Error:", err));
}
