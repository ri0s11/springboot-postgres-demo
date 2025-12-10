package com.iunis.alumnos.dto;

import java.util.Date;

public class AlumnoCarreraDTO {
    private Long id;
    private String nombre;
    private String apellido;
    private Date fecha_nacimiento;
    private String carrera;

    public AlumnoCarreraDTO() {
    }

    public AlumnoCarreraDTO(Long id, String nombre, String apellido, Date fecha_nacimiento, String carrera) {
        this.id = id;
        this.nombre = nombre;
        this.apellido = apellido;
        this.fecha_nacimiento = fecha_nacimiento;
        this.carrera = carrera;
    }

    public Long getId() {
        return id;
    }

    public String getNombre() {
        return nombre;
    }

    public String getApellido() {
        return apellido;
    }

    public Date getFecha_nacimiento() {
        return fecha_nacimiento;
    }

    public String getCarrera() {
        return carrera;
    }
}
