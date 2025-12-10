package com.iunis.alumnos.service;

import com.iunis.alumnos.model.Carrera;
import com.iunis.alumnos.repository.CarreraRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CarreraService {

    private final CarreraRepository carreraRepository;

    public CarreraService(CarreraRepository carreraRepository) {
        this.carreraRepository = carreraRepository;
    }

    public List<Carrera> obtenerCarreras(){
        return carreraRepository.findAll();
    }

    public Carrera obtenerCarreraPorId(Long id){
        return carreraRepository.findById(id)
                .orElseThrow(()-> new RuntimeException("Carrera no encontrada por id: " + id));
    }
}
