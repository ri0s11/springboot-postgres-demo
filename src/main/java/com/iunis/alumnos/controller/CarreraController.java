package com.iunis.alumnos.controller;

import com.iunis.alumnos.model.Carrera;
import com.iunis.alumnos.service.CarreraService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/carreras")
public class CarreraController {

    private final CarreraService carreraService;

    public CarreraController(CarreraService carreraService) {
        this.carreraService = carreraService;
    }

    @GetMapping
    public List<Carrera> listarCarreras(){
        return carreraService.obtenerCarreras();
    }

    @GetMapping("/{id}")
    public Carrera obtenerCarreraPorId(@PathVariable Long id){
        return carreraService.obtenerCarreraPorId(id);
    }
}
