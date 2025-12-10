document.addEventListener("DOMContentLoaded", () => {

  const tbody = document.querySelector("#tablaAlumnos tbody");

  fetch("/api/alumnos/con-carrera")
    .then(response => {
      if (!response.ok) {
        throw new Error("Error al obtener los datos del servidor");
      }
      return response.json();
    })
    .then(data => {
      data.forEach(alumno => {
        const fila = document.createElement("tr");

        fila.innerHTML = `
          <td>${alumno.id}</td>
          <td>${alumno.nombre}</td>
          <td>${alumno.apellido}</td>
          <td>${calcularEdad(alumno.fecha_nacimiento)}</td>
          <td>${alumno.carrera}</td>
        `;

        tbody.appendChild(fila);
      });
    })
    .catch(error => {
      console.error("Error:", error);
      tbody.innerHTML = `<tr><td colspan="4" style="text-align:center; color:red;">Error al cargar los datos</td></tr>`;
    });
});

function calcularEdad(fechaNacimiento) {
  const nacimiento = new Date(fechaNacimiento);
  const hoy = new Date();

  let edad = hoy.getFullYear() - nacimiento.getFullYear();

  const mesActual = hoy.getMonth();
  const mesNacimiento = nacimiento.getMonth();
  const diaActual = hoy.getDate();
  const diaNacimiento = nacimiento.getDate();

  if (
    mesActual < mesNacimiento ||
    (mesActual === mesNacimiento && diaActual < diaNacimiento)
  ) {
    edad--;
  }

  return edad;
}