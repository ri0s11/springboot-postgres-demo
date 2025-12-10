// OBTENER ID DESDE LA URL (para saber si es crear o editar)
const params = new URLSearchParams(window.location.search);
const alumnoId = params.get("id");

// CARGAR CARRERAS
document.addEventListener("DOMContentLoaded", () => {
    cargarCarreras();

    if (alumnoId) {
        cargarAlumno();
        document.getElementById("tituloForm").textContent = "Editar Alumno";
    }
});

// CARGAR CARRERAS DESDE API
function cargarCarreras() {
    fetch("/api/carreras")
        .then(resp => resp.json())
        .then(data => {
            const select = document.getElementById("carrera");
            data.forEach(c => {
                select.innerHTML += `<option value="${c.id}">${c.nombre}</option>`;
            });
        })
        .catch(err => console.error("Error carreras:", err));
}

// CARGAR ALUMNO PARA EDICIÓN
function cargarAlumno() {
    fetch(`/api/alumnos/${alumnoId}`)
        .then(resp => resp.json())
        .then(alumno => {
            document.getElementById("id").value = alumno.id;
            document.getElementById("nombre").value = alumno.nombre;
            document.getElementById("apellido").value = alumno.apellido;
            document.getElementById("fechaNacimiento").value = alumno.fechaNacimiento.split("T")[0];
            document.getElementById("carrera").value = alumno.carrera.id;
        })
        .catch(err => console.error("Error alumno:", err));
}

// MANEJAR ENVÍO DEL FORMULARIO
document.getElementById("formAlumno").addEventListener("submit", function (e) {
    e.preventDefault();

    // Objeto alumno SIN ID POR DEFAULT
    const alumno = {
        nombre: document.getElementById("nombre").value,
        apellido: document.getElementById("apellido").value,
        fechaNacimiento: document.getElementById("fechaNacimiento").value,
        carrera: {
            id: Number(document.getElementById("carrera").value)
        }
    };

    let metodo;
    let url;

    if (alumnoId) {
        // Si es edición → agregar id
        alumno.id = Number(alumnoId);
        metodo = "PUT";
        url = `/api/alumnos/${alumnoId}`;
    } else {
        // Si es creación → asegurar que NO se envíe id
        metodo = "POST";
        url = "/api/alumnos";
    }

    fetch(url, {
        method: metodo,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(alumno)
    })
        .then(resp => {
            if (!resp.ok) throw new Error("Error al guardar alumno");
            window.location.href = "alumnos.html";
        })
        .catch(err => console.error("Error:", err));
});
