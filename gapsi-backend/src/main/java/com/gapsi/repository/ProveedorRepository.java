package com.gapsi.repository;

import com.gapsi.model.Proveedor;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProveedorRepository extends JpaRepository<Proveedor, Long> {
    boolean existsByNombreIgnoreCase(String nombre);
}
