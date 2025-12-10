package com.iunis.alumnos.controller;

import com.iunis.alumnos.dto.AlumnoCarreraDTO;
import com.iunis.alumnos.model.Alumno;
import com.iunis.alumnos.service.AlumnoService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/alumnos")
public class AlumnoController {

    private final AlumnoService alumnoService;

    public AlumnoController(AlumnoService alumnoService) {
        this.alumnoService = alumnoService;
    }

    //CRUD's
    @GetMapping
    public List<Alumno> listarAlumnos() {
        return alumnoService.obtenerTodos();
    }

    @GetMapping("/{id}")
    public Alumno obtenerAlumnoPorId(@PathVariable Long id){
        return alumnoService.obtenerAlumnoPorId(id);
    }

    @PostMapping()
    public Alumno guardarAlumno(@RequestBody Alumno alumno) {
        System.out.println("JSON recibido -> " + alumno);
        return alumnoService.guardar(alumno);
    }

    @PutMapping("/{id}")
    public Alumno actualizarAlumno(@PathVariable Long id, @RequestBody Alumno alumno){
        return alumnoService.actualizar(id,alumno);
    }

    @DeleteMapping("/{id}")
    public void eliminarAlumno(@PathVariable Long id) {
        alumnoService.eliminar(id);
    }

    @GetMapping("/con-carrera")
    public List<AlumnoCarreraDTO> listarAlumnosConCarrera() {
        return alumnoService.listarAlumnosConCarrera();
    }
}
