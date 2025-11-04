package com.gapsi.service;

import com.gapsi.exception.DuplicateNameException;
import com.gapsi.model.Proveedor;
import com.gapsi.repository.ProveedorRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

@Service
public class ProveedorService {

    private final ProveedorRepository repository;

    public ProveedorService(ProveedorRepository repository) {
        this.repository = repository;
    }

    public Page<Proveedor> listar(Pageable pageable) {
        return repository.findAll(pageable);
    }

    public Proveedor crear(Proveedor proveedor) {
        if (repository.existsByNombreIgnoreCase(proveedor.getNombre())) {
            throw new DuplicateNameException(proveedor.getNombre());
        }
        return repository.save(proveedor);
    }

    public void eliminar(Long id) {
        repository.deleteById(id);
    }
}
