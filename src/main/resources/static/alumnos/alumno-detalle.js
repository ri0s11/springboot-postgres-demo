// Obtener ID desde la URL
const urlParams = new URLSearchParams(window.location.search);
const alumnoId = urlParams.get("id");


// Cargar alumno al cargar la página
document.addEventListener("DOMContentLoaded", () => {
    if (!alumnoId) {
        document.getElementById("detalleAlumno").innerHTML =
            `<div class="alert alert-danger">No se especificó el alumno.</div>`;
        return;
    }

    cargarAlumno();
});

// Llamar al backend para obtener un alumno
function cargarAlumno() {
    fetch(`/api/alumnos/${alumnoId}`)
        .then(response => response.json())
        .then(alumno => mostrarDetalle(alumno))
        .catch(error => {
            console.error("Error:", error);
            document.getElementById("detalleAlumno").innerHTML =
                `<div class="alert alert-danger">Error al cargar el alumno.</div>`;
        });
}

// Renderizar información
function mostrarDetalle(alumno) {
    const contenedor = document.getElementById("detalleAlumno");

    contenedor.innerHTML = `
        <ul class="list-group">
            <li class="list-group-item"><strong>ID:</strong> ${alumno.id}</li>
            <li class="list-group-item"><strong>Nombre:</strong> ${alumno.nombre}</li>
            <li class="list-group-item"><strong>Apellido:</strong> ${alumno.apellido}</li>
            <li class="list-group-item"><strong>Fecha Nac:</strong> ${formatearFecha(alumno.fechaNacimiento)}</li>
            <li class="list-group-item"><strong>Carrera:</strong> ${alumno.carrera ? alumno.carrera.nombre : "Sin carrera"}</li>
        </ul>
    `;
}

function formatearFecha(fechaIso) {
    if (!fechaIso) return "—";
    return fechaIso.split("T")[0];
}
