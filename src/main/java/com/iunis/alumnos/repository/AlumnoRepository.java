package com.iunis.alumnos.repository;


import com.iunis.alumnos.dto.AlumnoCarreraDTO;
import com.iunis.alumnos.model.Alumno;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AlumnoRepository extends JpaRepository<Alumno, Long> {

    @Query("SELECT new com.iunis.alumnos.dto.AlumnoCarreraDTO(a.id, a.nombre, a.apellido, a.fechaNacimiento, c.nombre) " +
            "FROM Alumno a LEFT JOIN a.carrera c ORDER BY a.id")
    List<AlumnoCarreraDTO> obtenerAlumnosConCarrera();
}

