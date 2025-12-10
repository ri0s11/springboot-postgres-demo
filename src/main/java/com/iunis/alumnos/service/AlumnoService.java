package com.iunis.alumnos.service;

import com.iunis.alumnos.dto.AlumnoCarreraDTO;
import com.iunis.alumnos.model.Alumno;
import com.iunis.alumnos.repository.AlumnoRepository;
import org.springframework.stereotype.Service;

import java.security.PublicKey;
import java.util.List;

@Service
public class AlumnoService {

    private final AlumnoRepository alumnoRepository;

    public AlumnoService(AlumnoRepository alumnoRepository) {
        this.alumnoRepository = alumnoRepository;
    }

    //CRUD's del service

    public List<Alumno> obtenerTodos() {
        return alumnoRepository.findAll();
    }

    public Alumno obtenerAlumnoPorId(Long id) {
        return alumnoRepository.findById(id)
                .orElseThrow(()-> new RuntimeException("Alumno no encontrado por id: " + id));
    }

    public Alumno guardar(Alumno alumno) {
        alumno.setId(null);
        return alumnoRepository.save(alumno);
    }

    public Alumno actualizar(Long id, Alumno alumnoActualizado) {
        Alumno alumno = obtenerAlumnoPorId(id);
        alumno.setNombre(alumnoActualizado.getNombre());
        alumno.setApellido(alumnoActualizado.getApellido());
        alumno.setFechaNacimiento(alumnoActualizado.getFechaNacimiento());
        alumno.setCarrera(alumnoActualizado.getCarrera());
        return alumnoRepository.save(alumno);
    }

    public void eliminar(Long id) {
        alumnoRepository.deleteById(id);
    }

    public List<AlumnoCarreraDTO> listarAlumnosConCarrera() {
        return alumnoRepository.obtenerAlumnosConCarrera();
    }
}
